/* Shared by the form and the API, so both apply the same rules. */
export type InquiryInput = { name: string; phone: string; service: string; message: string; lang: "en" | "bn" };
export type InquiryErrors = Partial<Record<"name" | "phone" | "service", true>>;

/** Accepts Bengali digits, spaces, dashes and a +91 or 0 prefix. */
export function normalisePhone(raw: string) {
  const latin = raw.replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6));
  const digits = latin.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function parseInquiry(raw: unknown, serviceIds: string[]) {
  const r = (raw ?? {}) as Record<string, unknown>;
  const value: InquiryInput = {
    name: clean(r.name, 60),
    phone: normalisePhone(clean(r.phone, 20)),
    service: clean(r.service, 60),
    message: clean(r.message, 500),
    lang: r.lang === "bn" ? "bn" : "en",
  };
  const errors: InquiryErrors = {};
  if (value.name.length < 2) errors.name = true;
  if (!/^[6-9]\d{9}$/.test(value.phone)) errors.phone = true;
  if (value.service !== "other" && !serviceIds.includes(value.service)) errors.service = true;
  return { value, errors, ok: Object.keys(errors).length === 0 };
}
