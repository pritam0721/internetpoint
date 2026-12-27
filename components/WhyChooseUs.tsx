import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { reasons } from "@/data/content";
import { cn } from "@/lib/utils";

export function WhyChooseUs() {
  return (
    <section className="section">
      <SectionHeading title="Why Choose Us" />
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {reasons.map(({ title, text, icon: Icon }, i) => {
          const wide = i === 0 || i === 3;
          return (
            <li key={title} className={cn(wide && "md:col-span-2")}>
              <Reveal delay={i * 0.06} className="h-full">
                <Card className={cn("relative h-full overflow-hidden p-6", i === 0 && "border-gold/30")}>
                  <Icon className="mb-4 size-8 text-cyan" aria-hidden />
                  <h3 className="font-display text-2xl font-extrabold">{title}</h3>
                  <p className="mt-2 max-w-sm text-muted">{text}</p>
                  {i === 0 && (
                    <span className="pointer-events-none absolute -right-2 -bottom-6 font-display text-[9rem] leading-none font-extrabold text-gold/10" aria-hidden>
                      10+
                    </span>
                  )}
                </Card>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
