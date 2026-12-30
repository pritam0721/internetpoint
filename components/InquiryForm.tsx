"use client";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useDetail } from "@/components/Detail";
import { useLang } from "@/components/Language";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, categories, getService, services, waText } from "@/data/content";
import { ui } from "@/data/ui";
import { parseInquiry, type InquiryErrors, type InquiryInput } from "@/lib/inquiry";

type Status = "idle" | "sending" | "stored" | "handoff" | "error";

export function InquiryForm() {
  const { t, lang } = useLang();
  const { inquiry, setInquiry } = useDetail();
  const [form, setForm] = useState({ name: "", phone: "", message: "", website: "" });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState<InquiryInput | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const message = (v: InquiryInput) => {
    const name = getService(v.service)?.name;
    const label = name ? t(name) : t(ui.fOther);
    return [
      lang === "bn" ? "নমস্কার Internet Point, একটি অনুসন্ধান:" : "Hi Internet Point, an inquiry:",
      `${t(ui.fName)}: ${v.name}`,
      `${t(ui.fPhone)}: ${v.phone}`,
      `${t(ui.fService)}: ${label}`,
      v.message,
    ].filter(Boolean).join("\n");
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const result = parseInquiry({ ...form, service: inquiry, lang }, services.map((s) => s.id));
    setErrors(result.errors);
    if (!result.ok) {
      const first = Object.keys(result.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setSent(result.value);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.value, website: form.website }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { stored: boolean };
      setStatus(data.stored ? "stored" : "handoff");
    } catch {
      setStatus("error");
    }
  }

  const reset = () => {
    setForm({ name: "", phone: "", message: "", website: "" });
    setInquiry("");
    setStatus("idle");
  };

  const error = (key: keyof InquiryErrors, text: string) =>
    errors[key] && (
      <p id={`err-${key}`} className="mt-1.5 text-sm font-semibold text-[#ffb4a9]">{text}</p>
    );
  const aria = (key: keyof InquiryErrors) => ({ "aria-invalid": errors[key] || undefined, "aria-describedby": errors[key] ? `err-${key}` : undefined });

  const done = status === "stored" || status === "handoff" || status === "error";

  return (
    <section id="inquiry" className="section">
      <SectionHeading title={t(ui.formTitle)} text={t(ui.formText)} />
      <Reveal className="mx-auto max-w-2xl">
        <Card className="p-5 sm:p-8">
          {done && sent ? (
            <div role="status" className="pop flex flex-col items-center gap-3 py-6 text-center">
              {status === "error" ? <TriangleAlert className="size-12 text-gold" aria-hidden /> : <CheckCircle2 className="size-12 text-cyan" aria-hidden />}
              <h3 className="display text-3xl font-extrabold">{t(status === "stored" ? ui.okTitle : status === "handoff" ? ui.handoffTitle : ui.failTitle)}</h3>
              <p className="max-w-md text-lg text-muted">
                {status === "stored" ? `${t(ui.okText)} ${sent.phone}` : t(status === "handoff" ? ui.handoffText : ui.failText)}
              </p>
              <Button asChild size="lg" variant={status === "stored" ? "outline" : "default"} className="mt-2 h-auto py-3 whitespace-normal">
                <a href={waText(message(sent))} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {t(status === "stored" ? ui.alsoWa : ui.sendWa)}
                </a>
              </Button>
              {status === "error" && (
                <a href={business.tel} className="inline-flex min-h-11 items-center font-semibold text-gold">
                  {t(ui.callNumber)} {business.phoneDisplay}
                </a>
              )}
              <button type="button" onClick={status === "error" ? () => setStatus("idle") : reset} className="min-h-11 cursor-pointer text-muted underline underline-offset-4 hover:text-white">
                {t(ui.again)}
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className="mb-1.5 block font-semibold">{t(ui.fName)}</label>
                <input id="q-name" name="name" autoComplete="name" value={form.name} onChange={set("name")} maxLength={60} className="field" {...aria("name")} />
                {error("name", t(ui.errName))}
              </div>
              <div>
                <label htmlFor="q-phone" className="mb-1.5 block font-semibold">{t(ui.fPhone)}</label>
                <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t(ui.fPhoneHint)} value={form.phone} onChange={set("phone")} maxLength={20} className="field" {...aria("phone")} />
                {error("phone", t(ui.errPhone))}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="q-service" className="mb-1.5 block font-semibold">{t(ui.fService)}</label>
                <select
                  id="q-service"
                  name="service"
                  value={inquiry}
                  onChange={(e) => {
                    setInquiry(e.target.value);
                    setErrors((x) => ({ ...x, service: undefined }));
                  }}
                  className="field"
                  {...aria("service")}
                >
                  <option value="">{t(ui.fChoose)}</option>
                  {categories.map((c) => (
                    <optgroup key={c.id} label={t(c.label)}>
                      {services.filter((s) => s.category === c.id).map((s) => (
                        <option key={s.id} value={s.id}>{t(s.name)}</option>
                      ))}
                    </optgroup>
                  ))}
                  <option value="other">{t(ui.fOther)}</option>
                </select>
                {error("service", t(ui.errService))}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="q-message" className="mb-1.5 block font-semibold">{t(ui.fMessage)}</label>
                <textarea id="q-message" name="message" rows={3} maxLength={500} value={form.message} onChange={set("message")} className="field py-3" />
              </div>
              {/* Spam trap: people never see or fill this. */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden />
              <p className="text-sm text-muted sm:col-span-2">{t(ui.fPrivacy)}</p>
              <Button type="submit" size="lg" disabled={status === "sending"} className="w-full disabled:opacity-60 sm:col-span-2">
                <Send aria-hidden /> {t(status === "sending" ? ui.fSending : ui.fSubmit)}
              </Button>
            </form>
          )}
        </Card>
      </Reveal>
    </section>
  );
}
