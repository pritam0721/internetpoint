import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

const digest = (v: string) => createHash("sha256").update(v).digest();

/** Returns an error response unless the request carries "Authorization: Bearer <secret>". */
export function requireBearer(req: Request, secret: string | undefined) {
  if (!secret || secret.length < 24) {
    return Response.json({ error: "Disabled: set a secret of at least 24 characters." }, { status: 503 });
  }
  const given = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!timingSafeEqual(digest(given), digest(secret))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

const hits = new Map<string, number[]>();

/** Best-effort limit per server instance. Use a shared store if spam becomes a problem. */
export function rateLimited(req: Request, max = 5, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > max;
}
