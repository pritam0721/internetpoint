"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDetail } from "@/components/Detail";
import { useLang } from "@/components/Language";
import { SectionHeading } from "@/components/SectionHeading";
import { allTab, categories, services, type Service } from "@/data/content";
import { ui } from "@/data/ui";

const tabs = [allTab, ...categories];
// "All Services" follows the order of the category tabs.
const ordered = categories.flatMap((c) => services.filter((s) => s.category === c.id));

function ServiceCard({ service }: { service: Service }) {
  const { t, num } = useLang();
  const { openDetail } = useDetail();
  const [peek, setPeek] = useState(false);
  const Icon = service.icon;

  return (
    <HoverCard open={peek} onOpenChange={setPeek} openDelay={450} closeDelay={80}>
      <HoverCardTrigger asChild>
        <button
          type="button"
          aria-haspopup="dialog"
          onFocus={(e) => e.preventDefault()}
          onClick={() => {
            setPeek(false);
            openDetail(service.id);
          }}
          className="group block size-full cursor-pointer rounded-2xl text-left focus-visible:ring-2 focus-visible:ring-cyan"
        >
          <Card className="flex h-full items-center gap-3 p-3.5 transition-[border-color,box-shadow,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-cyan/70 group-hover:shadow-[0_14px_40px_rgba(0,229,255,0.14)] group-active:scale-[0.99] lg:p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan transition-colors group-hover:bg-cyan group-hover:text-ink">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block leading-snug font-semibold">{t(service.name)}</span>
              <span className="mt-1 flex items-start gap-1.5 text-sm leading-snug text-muted">
                <FileText className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                <span className="line-clamp-2">
                  {t(service.docs[0])}
                  {service.docs.length > 1 && ` +${num(service.docs.length - 1)}`}
                </span>
              </span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-cyan transition-transform group-hover:translate-x-1" aria-hidden />
            <span className="sr-only">{t(ui.details)}</span>
          </Card>
        </button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="font-semibold text-cyan">{t(ui.docsTitle)}</p>
        <ul className="mt-2 list-disc space-y-1 pl-4 marker:text-cyan">
          {service.docs.map((d) => (
            <li key={d.en}>{t(d)}</li>
          ))}
        </ul>
      </HoverCardContent>
    </HoverCard>
  );
}

export function Services() {
  const { t } = useLang();
  const [tab, setTab] = useState<string>("all");
  const row = useRef<HTMLDivElement>(null);

  // On phones the tab row scrolls sideways, so keep the active tab in view.
  useEffect(() => {
    const el = row.current;
    const active = el?.querySelector<HTMLElement>('[data-state="active"]');
    if (el && active) el.scrollBy({ left: active.getBoundingClientRect().left - el.getBoundingClientRect().left - 16, behavior: "smooth" });
  }, [tab]);

  const visible = tab === "all" ? ordered : ordered.filter((s) => s.category === tab);

  return (
    <section id="service" className="section">
      <SectionHeading title={t(ui.serviceTitle)} text={t(ui.serviceText)} />
      <Tabs value={tab} onValueChange={setTab}>
        <div ref={row} className="no-scrollbar -mx-4 mb-6 overflow-x-auto px-4 py-1 lg:mx-0 lg:px-0">
          <TabsList aria-label={t(ui.categories)} className="w-max lg:w-auto lg:flex-wrap">
            {tabs.map(({ id, label, icon: Icon }) => (
              <TabsTrigger key={id} value={id}>
                <Icon aria-hidden /> {t(label)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value={tab} className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul key={tab} exit={{ opacity: 0 }} transition={{ duration: 0.12 }} className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((service, i) => (
                <motion.li
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.04 }}
                  className="min-w-0"
                >
                  <ServiceCard service={service} />
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </TabsContent>
      </Tabs>
    </section>
  );
}
