"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, Clock, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useLang } from "@/components/Language";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories, getService, timingByCategory, waLink, type Service } from "@/data/content";
import { ui } from "@/data/ui";
import { scrollToId } from "@/lib/utils";

type Ctx = {
  openDetail: (serviceId: string) => void;
  /** Service preselected in the inquiry form. */
  inquiry: string;
  setInquiry: (serviceId: string) => void;
};
const DetailContext = createContext<Ctx | null>(null);

export function useDetail() {
  const ctx = useContext(DetailContext);
  if (!ctx) throw new Error("useDetail must be used inside DetailProvider");
  return ctx;
}

function Checklist({ service }: { service: Service }) {
  const { t } = useLang();
  const [ticked, setTicked] = useState<number[]>([]);
  return (
    <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
      {service.docs.map((doc, i) => {
        const on = ticked.includes(i);
        return (
          <li key={doc.en}>
            <label className="flex min-h-12 cursor-pointer items-center gap-3 py-2.5">
              <input type="checkbox" className="peer sr-only" checked={on} onChange={() => setTicked(on ? ticked.filter((x) => x !== i) : [...ticked, i])} />
              <span className="grid size-6 shrink-0 place-items-center rounded-md border border-cyan/50 text-ink transition-colors peer-checked:border-cyan peer-checked:bg-cyan peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                {on && <Check className="size-4" strokeWidth={3} aria-hidden />}
              </span>
              <span className={on ? "text-muted line-through decoration-cyan/60" : ""}>{t(doc)}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

export function DetailProvider({ children }: { children: ReactNode }) {
  const { t, lang } = useLang();
  const [id, setId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [inquiry, setInquiry] = useState("");
  const goToForm = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const value = useMemo<Ctx>(
    () => ({
      openDetail: (serviceId) => {
        opener.current = document.activeElement as HTMLElement | null;
        setId(serviceId);
        setOpen(true);
      },
      inquiry,
      setInquiry,
    }),
    [inquiry],
  );

  const service = id ? getService(id) : undefined;
  const category = service && categories.find((c) => c.id === service.category);

  return (
    <DetailContext.Provider value={value}>
      {children}
      <Dialog open={open && Boolean(service)} onOpenChange={setOpen}>
        {service && category && (
          <DialogContent
            // Keep focus on the panel so a phone keyboard or the close button does not grab it.
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              (e.currentTarget as HTMLElement).focus();
            }}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              if (!goToForm.current) {
                opener.current?.focus({ preventScroll: true });
                return;
              }
              goToForm.current = false;
              if (pathname === "/") requestAnimationFrame(() => scrollToId("inquiry"));
              else router.push("/#inquiry");
            }}
          >
            <div className="flex items-start gap-3 border-b border-white/10 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan/10 text-cyan">
                <service.icon className="size-6" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <DialogTitle className="display text-2xl font-extrabold text-gold">{t(service.name)}</DialogTitle>
                <p className="mt-1 text-sm text-muted">{t(category.label)}</p>
              </div>
              <DialogClose aria-label={t(ui.close)} className="-mt-1 -mr-1 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/10">
                <X className="size-6" aria-hidden />
              </DialogClose>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
              <DialogDescription className="text-lg leading-relaxed">{t(service.summary)}</DialogDescription>

              <h3 className="mt-6 font-semibold text-cyan">{t(ui.docsTitle)}</h3>
              <p className="text-sm text-muted">{t(ui.docsHint)}</p>
              <Checklist key={service.id} service={service} />

              <dl className="mt-5 space-y-4 text-[0.95rem]">
                {service.note && (
                  <div className="flex gap-3 rounded-2xl border border-gold/30 bg-gold/5 p-4">
                    <Info className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                    <div>
                      <dt className="font-semibold text-gold">{t(ui.goodToKnow)}</dt>
                      <dd>{t(service.note)}</dd>
                    </div>
                  </div>
                )}
                <div className="flex gap-3 px-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden />
                  <div>
                    <dt className="font-semibold">{t(ui.timing)}</dt>
                    <dd className="text-muted">{t(service.timing ?? timingByCategory[service.category])}</dd>
                  </div>
                </div>
              </dl>
              <p className="mt-5 text-sm text-muted">{t(ui.docsDisclaimer)}</p>
            </div>

            <div className="border-t border-white/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Button asChild size="lg" className="h-auto w-full py-3 text-center whitespace-normal">
                <a href={waLink(lang, t(service.name))} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {t(ui.inquireNow)}
                </a>
              </Button>
              <DialogClose asChild>
                <Link
                  href="/#inquiry"
                  onClick={(e) => {
                    e.preventDefault();
                    setInquiry(service.id);
                    goToForm.current = true;
                    setOpen(false);
                  }}
                  className="mt-1 flex min-h-11 items-center justify-center text-center text-sm font-semibold text-muted underline underline-offset-4 hover:text-white"
                >
                  {t(ui.useForm)}
                </Link>
              </DialogClose>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </DetailContext.Provider>
  );
}
