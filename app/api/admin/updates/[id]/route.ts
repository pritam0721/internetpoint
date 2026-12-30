import { parseUpdate, refreshUpdates } from "@/lib/admin-updates";
import { requireBearer } from "@/lib/api";
import { db, hasDb } from "@/lib/db";

type Ctx = { params: Promise<{ id: string }> };

async function change(req: Request, { params }: Ctx, method: "PATCH" | "DELETE") {
  const denied = requireBearer(req, process.env.ADMIN_API_TOKEN);
  if (denied) return denied;
  if (!hasDb) return Response.json({ error: "Connect a database first (see docs/ADMIN.md)." }, { status: 501 });

  let body: string | undefined;
  if (method === "PATCH") {
    const { row, error } = parseUpdate(await req.json().catch(() => null), true);
    if (error || !row || !Object.keys(row).length) return Response.json({ error: error ?? "Nothing to change" }, { status: 422 });
    body = JSON.stringify({ ...row, updated_at: new Date().toISOString() });
  }

  const { id } = await params;
  const rows = await db<unknown[]>(`updates?id=eq.${encodeURIComponent(id)}`, { method, body, cache: "no-store" });
  if (!rows.length) return Response.json({ error: "Not found" }, { status: 404 });
  refreshUpdates();
  return Response.json({ update: rows[0] });
}

export const PATCH = (req: Request, ctx: Ctx) => change(req, ctx, "PATCH");
export const DELETE = (req: Request, ctx: Ctx) => change(req, ctx, "DELETE");
