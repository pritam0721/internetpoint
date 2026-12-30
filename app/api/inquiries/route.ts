import { getService, services } from "@/data/content";
import { rateLimited } from "@/lib/api";
import { db, hasDb } from "@/lib/db";
import { parseInquiry } from "@/lib/inquiry";

/**
 * stored: true  -> saved in the database or delivered to the webhook.
 * stored: false -> nothing is configured, so the form asks the visitor to send it on WhatsApp.
 */
export async function POST(req: Request) {
  if (rateLimited(req)) return Response.json({ error: "Too many requests" }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request" }, { status: 400 });
  // Hidden field that only bots fill in.
  if (body.website) return Response.json({ ok: true, stored: true });

  const { value, errors, ok } = parseInquiry(body, services.map((s) => s.id));
  if (!ok) return Response.json({ errors }, { status: 422 });

  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  let stored = false;
  try {
    if (hasDb) {
      await db("inquiries", { method: "POST", body: JSON.stringify(value), cache: "no-store" });
      stored = true;
    }
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...value, serviceName: getService(value.service)?.name.en ?? "Other" }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) stored = true;
      else if (!stored) throw new Error(`Webhook failed (${res.status})`);
    }
  } catch (error) {
    // Never log the visitor's details.
    console.error("Inquiry delivery failed:", (error as Error).message);
    if (!stored) return Response.json({ error: "Could not save" }, { status: 502 });
  }
  return Response.json({ ok: true, stored });
}
