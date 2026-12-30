import { getUpdates } from "@/lib/updates";

export const revalidate = 300;

export async function GET() {
  return Response.json({ updates: await getUpdates() });
}
