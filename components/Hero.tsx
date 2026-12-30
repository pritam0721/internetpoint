"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, Landmark, Phone, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CircuitBackdrop } from "@/components/CircuitBackdrop";
import { HeroShowcase } from "@/components/HeroShowcase";
import { useLang } from "@/components/Language";
import { Magnetic } from "@/components/Motion";
import { NewsTicker } from "@/components/NewsTicker";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, waLink } from "@/data/content";
import { ui } from "@/data/ui";
import type { Update } from "@/lib/updates-shared";

/** The brand name rises letter by letter, then a light passes across it. */
function Wordmark() {
  let n = 0;
  return (
    <h1 aria-label={business.name} lang="en" className="mt-3 font-display text-[clamp(4.25rem,23vw,7rem)] leading-[0.86] font-extrabold lg:text-[clamp(6rem,10.4vw,8.75rem)]">
      {business.name.split(" ").map((word) => (
        <span key={word} aria-hidden className="block overflow-hidden py-[0.02em] whitespace-nowrap">
          {[...word].map((letter, i) => (
            <span key={i} className="letter" style={{ "--i": n++ } as React.CSSProperties}>
              <span>{letter}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export function Hero({ news }: { news: Update[] }) {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden pt-[calc(4rem+env(safe-area-inset-top))]">
      <motion.div style={{ y: drift, opacity: fade }} className="absolute inset-0 motion-reduce:transform-none! motion-reduce:opacity-100!" aria-hidden>
        <CircuitBackdrop />
      </motion.div>
      <NewsTicker items={news} />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-x-8 px-4 pt-5 sm:px-6 lg:min-h-[calc(100svh-13rem)] lg:grid-cols-[1fr_1.05fr] lg:content-center lg:py-8">
        <div className="min-w-0 text-center lg:self-end lg:text-left">
          <Badge className="rise text-center text-[0.8rem] sm:text-sm">{t(ui.heroBadge)}</Badge>
          <Wordmark />
          <p className="display rise mt-2 text-xl font-semibold text-balance [animation-delay:450ms] sm:text-2xl">{t(business.tagline)}</p>
        </div>

        <HeroShowcase className="rise mt-2 min-w-0 [animation-delay:200ms] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center" />

        <div className="flex min-w-0 flex-col text-center lg:self-start lg:text-left">
          <div className="rise mt-4 grid grid-cols-2 gap-2 [animation-delay:300ms] sm:mx-auto sm:max-w-md lg:mx-0 lg:mt-6">
            <Magnetic>
              <Button asChild size="lg" className="h-full w-full px-3 text-center text-base leading-tight whitespace-normal">
                <a href={waLink(lang)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> <span className="sm:hidden">{t(ui.whatsapp)}</span>
                  <span className="hidden sm:inline">{t(ui.chat)}</span>
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="gold" className="h-full w-full px-3 text-base">
                <a href={business.tel}>
                  <Phone aria-hidden /> <span className="sm:hidden">{t(ui.callNumber)}</span>
                  <span className="hidden sm:inline">{business.phoneDisplay}</span>
                </a>
              </Button>
            </Magnetic>
          </div>
          <p className="rise mt-5 text-lg leading-relaxed text-muted [animation-delay:380ms] lg:order-first lg:mt-3 lg:max-w-md">{t(ui.heroText)}</p>
        </div>
      </div>

      <ul className="relative mx-auto mt-6 grid max-w-6xl grid-cols-3 divide-x divide-white/10 border-t border-white/10 px-2 pb-8 sm:px-6">
        {[
          { label: ui.stat1, Icon: BadgeCheck },
          { label: ui.stat2, Icon: Landmark },
          { label: ui.stat3, Icon: Zap },
        ].map(({ label, Icon }) => (
          <li key={label.en} className="flex flex-col items-center gap-2 px-2 pt-4 text-center text-sm font-medium sm:flex-row sm:justify-center">
            <Icon className="size-5 shrink-0 text-cyan" aria-hidden />
            {t(label)}
          </li>
        ))}
      </ul>
    </section>
  );
}
