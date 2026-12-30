import { refreshUpdates } from "@/lib/admin-updates";
import { requireBearer } from "@/lib/api";

/** For edits made outside the admin API, e.g. directly in the Supabase dashboard. */
export async function POST(req: Request) {
  const denied = requireBearer(req, process.env.REVALIDATE_SECRET);
  if (denied) return denied;
  refreshUpdates();
  return Response.json({ revalidated: true, at: new Date().toISOString() });
}
