import "server-only";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const hasDb = Boolean(url && key);

/** Minimal Supabase REST call, so no extra SDK is needed. Server only. */
export async function db<T>(path: string, init: RequestInit & { next?: { tags?: string[]; revalidate?: number } } = {}) {
  if (!url || !key) throw new Error("Database is not configured");
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      // New "sb_secret_" keys are sent as apikey only; older service_role keys are JWTs.
      ...(key.startsWith("sb_") ? {} : { Authorization: `Bearer ${key}` }),
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`Database request failed (${res.status})`);
  const text = await res.text();
  return (text ? JSON.parse(text) : []) as T;
}
