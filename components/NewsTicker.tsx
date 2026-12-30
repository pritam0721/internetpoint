"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight, Pause, Play } from "lucide-react";
import { useLang } from "@/components/Language";
import { ui } from "@/data/ui";
import { shownLang } from "@/lib/text";
import type { Update } from "@/lib/updates-shared";

/** One offer or notice at a time, so both languages stay readable. */
export function NewsTicker({ items }: { items: Update[] }) {
  const { t, lang } = useLang();
  const [reduce, setReduce] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const moving = items.length > 1 && !paused && !held && !reduce;
  useEffect(() => {
    if (!moving) return;
    const timer = setInterval(() => setIndex((i) => i + 1), 5500);
    return () => clearInterval(timer);
  }, [moving]);

  if (!items.length) return null;
  const item = items[index % items.length];

  return (
    <div
      className="relative z-10 border-b border-gold/25 bg-gold/8"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 sm:px-6">
        <span className="size-2 shrink-0 rounded-full bg-gold shadow-[0_0_10px_#fde068]" aria-hidden />
        <Link href={`/updates#${item.id}`} key={item.id} className="ticker-in flex min-h-11 min-w-0 flex-1 items-center gap-1 py-1.5 text-sm font-semibold">
          <span className="line-clamp-2" lang={shownLang(item.title, lang)}>{t(item.title)}</span>
          <ChevronRight className="size-4 shrink-0 text-gold" aria-hidden />
        </Link>
        {items.length > 1 && !reduce && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={t(paused ? ui.play : ui.pause)} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:text-white">
            {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
