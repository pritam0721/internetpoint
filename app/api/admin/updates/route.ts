import { parseUpdate, refreshUpdates } from "@/lib/admin-updates";
import { requireBearer } from "@/lib/api";
import { db, hasDb } from "@/lib/db";

const noDb = () => Response.json({ error: "Connect a database first (see docs/ADMIN.md)." }, { status: 501 });

/** List everything, including drafts. */
export async function GET(req: Request) {
  const denied = requireBearer(req, process.env.ADMIN_API_TOKEN);
  if (denied) return denied;
  if (!hasDb) return noDb();
  return Response.json({ updates: await db("updates?select=*&order=publish_at.desc", { cache: "no-store" }) });
}

export async function POST(req: Request) {
  const denied = requireBearer(req, process.env.ADMIN_API_TOKEN);
  if (denied) return denied;
  if (!hasDb) return noDb();
  const { row, error } = parseUpdate(await req.json().catch(() => null));
  if (error) return Response.json({ error }, { status: 422 });
  const [created] = await db<unknown[]>("updates", { method: "POST", body: JSON.stringify(row), cache: "no-store" });
  refreshUpdates();
  return Response.json({ update: created }, { status: 201 });
}
