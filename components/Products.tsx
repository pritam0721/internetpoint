"use client";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useDetail } from "@/components/Detail";
import { useLang } from "@/components/Language";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { getService, products } from "@/data/content";
import { ui } from "@/data/ui";
import { cn } from "@/lib/utils";

export function Products() {
  const { t } = useLang();
  const { openDetail } = useDetail();
  const featured = products.filter((p) => p.image);
  const rest = products.filter((p) => !p.image);

  return (
    <section id="product" className="section">
      <SectionHeading title={t(ui.productTitle)} text={t(ui.productText)} />

      <div className="grid gap-4 md:grid-cols-2">
        {featured.map((p, i) => {
          const service = getService(p.serviceId)!;
          return (
            <Reveal key={p.serviceId} delay={i * 0.08}>
              <button type="button" aria-haspopup="dialog" onClick={() => openDetail(p.serviceId)} className="group block size-full cursor-pointer overflow-hidden rounded-3xl border border-white/10 text-left focus-visible:ring-2 focus-visible:ring-cyan">
                <span className={cn("relative block aspect-[4/3] overflow-hidden", i === 0 ? "spot-gold" : "spot-cyan")}>
                  <img src={p.image} alt="" width={800} height={600} loading="lazy" className="size-full object-contain transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="block bg-surface p-5">
                  <span className="display block text-3xl font-extrabold">{t(service.name)}</span>
                  <span className="mt-2 block text-muted">{t(p.blurb)}</span>
                  <span className="mt-4 inline-flex min-h-11 items-center gap-1 font-semibold text-cyan">
                    {t(ui.details)} <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {rest.map((p) => {
          const service = getService(p.serviceId)!;
          return (
            <li key={p.serviceId}>
              <button type="button" aria-haspopup="dialog" onClick={() => openDetail(p.serviceId)} className="group block size-full cursor-pointer rounded-2xl text-left focus-visible:ring-2 focus-visible:ring-cyan">
                <Card className="flex h-full items-center gap-4 p-4 transition-colors group-hover:border-cyan/70">
                  <service.icon className="size-7 shrink-0 text-gold" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block leading-snug font-semibold">{t(service.name)}</span>
                    <span className="mt-0.5 block text-sm text-muted">{t(p.blurb)}</span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-cyan transition-transform group-hover:translate-x-1" aria-hidden />
                </Card>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
