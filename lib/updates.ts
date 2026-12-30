import "server-only";
import seed from "@/data/updates.json";
import { db, hasDb } from "@/lib/db";
import { isLive, updateCategories, type Update, type UpdateCategory } from "@/lib/updates-shared";

export const UPDATES_TAG = "updates";

/** Database row shape (see supabase/schema.sql). */
export type UpdateRow = {
  id: string;
  category: UpdateCategory;
  title_en: string;
  title_bn: string | null;
  body_en: string;
  body_bn: string | null;
  publish_at: string;
  expires_at: string | null;
  published: boolean;
  show_in_ticker: boolean;
  service_id: string | null;
};

export const fromRow = (r: UpdateRow): Update => ({
  id: r.id,
  category: r.category,
  title: { en: r.title_en, bn: r.title_bn ?? undefined },
  body: { en: r.body_en, bn: r.body_bn ?? undefined },
  publishedAt: r.publish_at,
  expiresAt: r.expires_at ?? undefined,
  published: r.published,
  ticker: r.show_in_ticker,
  serviceId: r.service_id ?? undefined,
});

/** Live updates, newest first. Uses the database when configured, else data/updates.json. */
export async function getUpdates(): Promise<Update[]> {
  const all = hasDb
    ? (
        await db<UpdateRow[]>("updates?select=*&published=eq.true&order=publish_at.desc&limit=60", {
          next: { tags: [UPDATES_TAG], revalidate: 300 },
        })
      ).map(fromRow)
    : (seed as Update[]);

  return all
    .filter((u) => updateCategories.includes(u.category) && isLive(u))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
