import { requireBearer } from "@/lib/api";
import { db, hasDb } from "@/lib/db";

export async function GET(req: Request) {
  const denied = requireBearer(req, process.env.ADMIN_API_TOKEN);
  if (denied) return denied;
  if (!hasDb) return Response.json({ error: "Connect a database first (see docs/ADMIN.md)." }, { status: 501 });
  const inquiries = await db("inquiries?select=*&order=created_at.desc&limit=200", { cache: "no-store" });
  return Response.json({ inquiries }, { headers: { "Cache-Control": "no-store" } });
}
