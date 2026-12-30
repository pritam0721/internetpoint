"use client";
import { useLang } from "@/components/Language";
import { Reveal } from "@/components/Motion";
import { Reviews } from "@/components/Reviews";
import { SectionHeading } from "@/components/SectionHeading";
import { rating, reasons, reviews, services } from "@/data/content";
import { ui } from "@/data/ui";

export function About() {
  const { t, num } = useLang();
  const figures = [
    { value: `${num(10)}+`, label: ui.years },
    { value: num(rating.score), label: ui.googleRating },
    { value: num(services.length), label: ui.serviceCount },
  ];
  const quote = reviews.find((r) => r.name === "Sudipto Mondal")!;

  return (
    <section id="about" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t(ui.aboutTitle)} />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="max-w-xl text-xl leading-relaxed sm:text-2xl">{t(ui.aboutText)}</p>
            <dl className="mt-8 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
              {figures.map((f) => (
                <div key={f.label.en} className="flex flex-col-reverse justify-end px-3 py-5 first:pl-0">
                  <dt className="mt-1 text-sm leading-snug text-muted">{t(f.label)}</dt>
                  <dd className="display text-4xl font-extrabold text-gold sm:text-6xl">{f.value}</dd>
                </div>
              ))}
            </dl>
            <figure className="mt-8 border-l-2 border-cyan pl-5">
              <blockquote lang="en" className="text-xl leading-relaxed">“The service from Raja and his team is outstanding.”</blockquote>
              <figcaption className="mt-2 text-muted">
                {quote.name}, {t(ui.localGuide)}
              </figcaption>
            </figure>
          </Reveal>

          <ul className="divide-y divide-white/10 border-y border-white/10">
            {reasons.map(({ title, text, icon: Icon }, i) => (
              <li key={title.en}>
                <Reveal delay={i * 0.05} className="flex gap-4 py-5">
                  <Icon className="mt-1 size-7 shrink-0 text-cyan" aria-hidden />
                  <div>
                    <h3 className="display text-2xl font-extrabold">{t(title)}</h3>
                    <p className="mt-1 text-muted">{t(text)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Reviews />
    </section>
  );
}
