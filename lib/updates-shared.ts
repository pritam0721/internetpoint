import type { Text } from "@/lib/text";

export const updateCategories = ["offer", "notice", "announcement", "hours"] as const;
export type UpdateCategory = (typeof updateCategories)[number];

export type Update = {
  id: string;
  category: UpdateCategory;
  title: Text;
  body: Text;
  /** ISO date. A future date keeps the item hidden until then. */
  publishedAt: string;
  /** ISO date after which the item disappears (offers). */
  expiresAt?: string;
  published: boolean;
  /** Show in the news strip at the top of the home page. */
  ticker: boolean;
  /** Links the item to a service in data/content.ts. */
  serviceId?: string;
};

export function isLive(u: Update, now = Date.now()) {
  return u.published && Date.parse(u.publishedAt) <= now && (!u.expiresAt || Date.parse(u.expiresAt) > now);
}
