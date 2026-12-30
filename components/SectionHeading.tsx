import { Reveal } from "@/components/Motion";

/** Editorial header: large title, a short line beside it, one rule underneath. */
export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <Reveal className="section-head mb-8 flex flex-col gap-3 pb-5 md:flex-row md:items-end md:justify-between md:gap-10">
      <h2 className="display text-[clamp(2.5rem,8vw,4rem)] font-extrabold text-balance text-gold">{title}</h2>
      {text && <p className="max-w-sm text-lg leading-relaxed text-muted md:text-right">{text}</p>}
    </Reveal>
  );
}
