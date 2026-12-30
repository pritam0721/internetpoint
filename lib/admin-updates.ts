import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { services } from "@/data/content";
import { updateCategories } from "@/lib/updates-shared";
import { UPDATES_TAG, type UpdateRow } from "@/lib/updates";

/** Call after any change so visitors see it on their next load. */
export function refreshUpdates() {
  revalidateTag(UPDATES_TAG, { expire: 0 });
  revalidatePath("/");
  revalidatePath("/updates");
}

type Draft = Partial<Omit<UpdateRow, "id">>;

/** Validates an admin payload. `partial` is used for PATCH. */
export function parseUpdate(raw: unknown, partial = false): { row?: Draft; error?: string } {
  if (!raw || typeof raw !== "object") return { error: "Send a JSON object." };
  const r = raw as Record<string, unknown>;
  const row: Draft = {};
  const has = (k: string) => r[k] !== undefined;

  if (has("category") || !partial) {
    if (!updateCategories.includes(r.category as never)) return { error: `category must be one of: ${updateCategories.join(", ")}` };
    row.category = r.category as UpdateRow["category"];
  }
  for (const k of ["title_en", "body_en"] as const) {
    if (has(k) || !partial) {
      if (typeof r[k] !== "string" || !(r[k] as string).trim()) return { error: `${k} is required` };
      row[k] = (r[k] as string).trim().slice(0, k === "title_en" ? 120 : 1000);
    }
  }
  for (const k of ["title_bn", "body_bn"] as const) {
    if (has(k)) row[k] = typeof r[k] === "string" && r[k] ? (r[k] as string).trim().slice(0, k === "title_bn" ? 120 : 1000) : null;
  }
  for (const k of ["publish_at", "expires_at"] as const) {
    if (!has(k)) continue;
    if (r[k] === null && k === "expires_at") row.expires_at = null;
    else if (typeof r[k] === "string" && !Number.isNaN(Date.parse(r[k] as string))) row[k] = new Date(r[k] as string).toISOString();
    else return { error: `${k} must be an ISO date` };
  }
  for (const k of ["published", "show_in_ticker"] as const) {
    if (!has(k)) continue;
    if (typeof r[k] !== "boolean") return { error: `${k} must be true or false` };
    row[k] = r[k] as boolean;
  }
  if (has("service_id")) {
    if (r.service_id !== null && !services.some((s) => s.id === r.service_id)) return { error: "Unknown service_id" };
    row.service_id = r.service_id as string | null;
  }
  return { row };
}
