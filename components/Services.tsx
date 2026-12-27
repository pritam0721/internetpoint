"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { allTab, categories, services, waLink, type Service } from "@/data/content";

const tabs = [allTab, ...categories];

function matches(service: Service, query: string) {
  const haystack = `${service.name} ${service.keywords ?? ""}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word));
}

export function Services() {
  const [tab, setTab] = useState<string>("all");
  const [query, setQuery] = useState("");
  const tabScroller = useRef<HTMLDivElement>(null);

  // On phones the tab row scrolls sideways, so keep the active tab in view.
  useEffect(() => {
    const row = tabScroller.current;
    const active = row?.querySelector<HTMLElement>('[data-state="active"]');
    if (!row || !active) return;
    row.scrollBy({ left: active.getBoundingClientRect().left - row.getBoundingClientRect().left - 16, behavior: "smooth" });
  }, [tab]);

  useEffect(() => {
    const onCategory = (e: Event) => {
      setQuery("");
      setTab((e as CustomEvent<string>).detail);
    };
    window.addEventListener("ip:category", onCategory);
    return () => window.removeEventListener("ip:category", onCategory);
  }, []);

  const visible = useMemo(
    () => services.filter((s) => (tab === "all" || s.category === tab) && matches(s, query)),
    [tab, query],
  );

  return (
    <section id="services" className="section">
      <SectionHeading title="Our Services" text="Find what you need, then tap Inquire to ask us on WhatsApp." />

      <div className="relative mb-4 max-w-xl">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-cyan" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            // Search everything, so a result is never hidden behind the wrong tab.
            if (e.target.value) setTab("all");
          }}
          placeholder="Filter services..."
          aria-label="Filter services"
          className="h-13 w-full rounded-full border border-cyan/25 bg-surface pr-12 pl-12 text-base outline-none placeholder:text-muted focus:border-cyan focus:shadow-[0_0_20px_rgba(0,229,255,0.25)] [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted hover:text-white">
            <X className="size-5" aria-hidden />
          </button>
        )}
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <div ref={tabScroller} className="no-scrollbar -mx-4 mb-6 overflow-x-auto px-4 py-1 lg:mx-0 lg:px-0">
          <TabsList aria-label="Service categories" className="w-max lg:w-auto lg:flex-wrap">
            {tabs.map(({ id, label, icon: Icon }) => (
              <TabsTrigger key={id} value={id}>
                <Icon aria-hidden /> {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <p className="sr-only" role="status">{visible.length} services shown</p>

        <TabsContent value={tab} className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul key={tab} exit={{ opacity: 0 }} transition={{ duration: 0.12 }} className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visible.map(({ name, icon: Icon }, i) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.04 }}
                >
                  <Card className="flex h-full items-center gap-3 p-3 transition-[border-color,box-shadow] hover:border-cyan/70 hover:shadow-[0_0_24px_rgba(0,229,255,0.18)] lg:p-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="min-w-0 flex-1 text-base leading-snug font-semibold">{name}</h3>
                    <a
                      href={waLink(name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Inquire about ${name} on WhatsApp`}
                      className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-2 text-sm font-semibold text-cyan hover:bg-cyan/10 focus-visible:ring-2 focus-visible:ring-cyan"
                    >
                      Inquire <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </Card>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>

          {visible.length === 0 && (
            <Card className="p-6 text-center">
              <p className="mb-4 text-lg">Nothing matches “{query}”. Ask us, we may still be able to help.</p>
              <Button asChild>
                <a href={waLink(query)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Ask on WhatsApp
                </a>
              </Button>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
}
