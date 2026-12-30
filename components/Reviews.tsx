"use client";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useLang } from "@/components/Language";
import { Reveal } from "@/components/Motion";
import { Stars } from "@/components/Stars";
import { maps, moreReviews, rating, reviews, type Review } from "@/data/content";
import { ui } from "@/data/ui";
import { cn } from "@/lib/utils";

const initials = (name: string) => name.split(" ").map((p) => p[0]).slice(0, 2).join("");

function ReviewCard({ review, className }: { review: Review; className?: string }) {
  const { t } = useLang();
  return (
    <Card className={cn("flex flex-col gap-3 p-5", className)}>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback>{initials(review.name)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="leading-tight font-semibold">{review.name}</p>
          <p className="text-sm text-muted">{t(review.meta)}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <Stars />
        {review.localGuide && <Badge className="py-0.5 text-xs">{t(ui.localGuide)}</Badge>}
      </div>
      <blockquote lang="en" className="leading-relaxed text-white/90">“{review.text}”</blockquote>
    </Card>
  );
}

/** The list is repeated so the loop has no gap, even on very wide screens. */
function MarqueeRow({ items, reverse }: { items: Review[]; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden">
      <div className={cn("marquee-track flex w-max", reverse && "marquee-reverse")}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy > 0}>
            {items.map((r) => (
              <li key={r.name} className="flex w-[360px]">
                <ReviewCard review={r} className="w-full" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  const { t, num } = useLang();
  return (
    <div className="mt-20">
      <Reveal className="mx-auto mb-8 max-w-6xl px-4 sm:px-6">
        <h3 className="display text-4xl font-extrabold text-gold sm:text-5xl">{t(ui.reviewsTitle)}</h3>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Stars value={rating.score} className="size-6" />
          <p className="text-lg">
            <strong className="text-gold">{num(rating.score)}</strong> {t(ui.onGoogle)} {num(rating.count)} {t(ui.ratings)}
          </p>
          <a href={maps.listing} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-cyan underline underline-offset-4">
            {t(ui.readGoogle)}
          </a>
        </div>
      </Reveal>

      {/* Phones: swipe */}
      <ul tabIndex={0} aria-label={t(ui.reviewsSwipe)} className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:hidden">
        {reviews.map((r) => (
          <li key={r.name} className="flex w-[84%] max-w-sm shrink-0 snap-start">
            <ReviewCard review={r} className="w-full" />
          </li>
        ))}
      </ul>

      {/* Desktop: two rows drifting in opposite directions */}
      <div className="hidden space-y-4 motion-safe:md:block">
        <MarqueeRow items={reviews.slice(0, 4)} />
        <MarqueeRow items={reviews.slice(4)} reverse />
      </div>

      {/* Desktop with reduced motion: a still grid */}
      <ul className="mx-auto hidden max-w-6xl grid-cols-2 gap-4 px-6 motion-reduce:md:grid lg:grid-cols-4">
        {reviews.map((r) => (
          <li key={r.name} className="flex">
            <ReviewCard review={r} className="w-full" />
          </li>
        ))}
      </ul>

      <Reveal className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
        <Card className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label={t(ui.moreCustomers)}>
            {moreReviews.names.map((n) => (
              <li key={n} className="flex items-center gap-2 rounded-full border border-cyan/20 py-1 pr-3 pl-1 text-sm font-medium">
                <Avatar className="size-8">
                  <AvatarFallback className="text-xs">{initials(n)}</AvatarFallback>
                </Avatar>
                {n}
              </li>
            ))}
          </ul>
          <div>
            <Stars />
            <p lang="en" className="mt-1 text-muted">{moreReviews.quotes.map((q) => `“${q}”`).join("  ")}</p>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
