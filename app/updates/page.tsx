import type { Metadata } from "next";
import { Updates } from "@/components/Updates";
import { getUpdates } from "@/lib/updates";

export const revalidate = 300;
export const metadata: Metadata = { title: "Recent Updates | Internet Point, Hasnabad-Taki" };

export default async function UpdatesPage() {
  return <Updates items={await getUpdates()} page />;
}
