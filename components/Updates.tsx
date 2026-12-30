"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDetail } from "@/components/Detail";
import { useLang } from "@/components/Language";
import { SectionHeading } from "@/components/SectionHeading";
import { waLink } from "@/data/content";
import { ui } from "@/data/ui";
import { shownLang, type Text } from "@/lib/text";
import type { Update, UpdateCategory } from "@/lib/updates-shared";
import { cn } from "@/lib/utils";

const categoryLabel: Record<UpdateCategory, Text> = { offer: ui.catOffer, notice: ui.catNotice, announcement: ui.catNew, hours: ui.catHours };
const categoryTone: Record<UpdateCategory, string> = {
  offer: "border-gold/60 bg-gold/15 text-gold",
  notice: "border-cyan/50 bg-cyan/10 text-cyan",
  announcement: "border-white/30 bg-white/5 text-white",
  hours: "border-muted/50 bg-muted/10 text-muted",
};

function UpdateCard({ item, anchor }: { item: Update; anchor: boolean }) {
  const { t, lang } = useLang();
  const { openDetail } = useDetail();
  const date = (iso: string) =>
    new Intl.DateTimeFormat(lang === "bn" ? "bn-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(iso));

  return (
    <Card id={anchor ? item.id : undefined} className="update-card flex h-full scroll-mt-28 flex-col p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className={cn("rounded-full border px-3 py-0.5 font-semibold", categoryTone[item.category])}>{t(categoryLabel[item.category])}</span>
        <time dateTime={item.publishedAt} className="text-muted">{date(item.publishedAt)}</time>
      </div>
      <h3 className="display mt-4 text-2xl font-extrabold" lang={shownLang(item.title, lang)}>{t(item.title)}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted" lang={shownLang(item.body, lang)}>{t(item.body)}</p>
      {item.expiresAt && (
        <p className="mt-3 text-sm font-semibold text-gold">
          {t(ui.validTill)}: {date(item.expiresAt)}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-x-5">
        <a href={waLink(lang, t(item.title))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-cyan">
          {t(ui.aboutThis)} <ArrowUpRight className="size-4" aria-hidden />
        </a>
        {item.serviceId && (
          <button type="button" aria-haspopup="dialog" onClick={() => openDetail(item.serviceId!)} className="min-h-11 cursor-pointer font-semibold text-muted underline underline-offset-4 hover:text-white">
            {t(ui.details)}
          </button>
        )}
      </div>
    </Card>
  );
}

/** `page` shows everything (at /updates); the home section shows the latest few. */
export function Updates({ items, page = false }: { items: Update[]; page?: boolean }) {
  const { t } = useLang();
  const [tab, setTab] = useState("all");
  const tabs: [string, Text][] = [["all", ui.catAll], ["offer", ui.catOffer], ["notice", ui.catNotice], ["announcement", ui.catNew], ["hours", ui.catHours]];
  const matching = tab === "all" ? items : items.filter((u) => u.category === tab);
  const shown = page ? matching : matching.slice(0, 3);

  return (
    <section id="updates" className={cn("section", page && "pt-28! min-h-svh")}>
      <SectionHeading title={t(ui.updates)} text={t(ui.updatesText)} />
      <Tabs value={tab} onValueChange={setTab}>
        <div className="no-scrollbar -mx-4 mb-6 overflow-x-auto px-4 py-1 lg:mx-0 lg:px-0">
          <TabsList aria-label={t(ui.updates)} className="w-max">
            {tabs.map(([id, label]) => (
              <TabsTrigger key={id} value={id}>{t(label)}</TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value={tab} className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan">
          {shown.length ? (
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((item) => (
                <li key={item.id} className="min-w-0">
                  <UpdateCard item={item} anchor={page} />
                </li>
              ))}
            </ul>
          ) : (
            <Card className="p-8 text-center text-lg text-muted">{t(ui.noUpdates)}</Card>
          )}
        </TabsContent>
      </Tabs>
      <div className="mt-6 text-center">
        <Link href={page ? "/#home" : "/updates"} className="inline-flex min-h-11 items-center font-semibold text-cyan underline underline-offset-4">
          {t(page ? ui.backHome : ui.allUpdates)}
        </Link>
      </div>
    </section>
  );
}
