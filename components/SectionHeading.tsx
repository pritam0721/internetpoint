import { Reveal } from "@/components/Motion";

export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <Reveal className="mb-8 max-w-2xl">
      <h2 className="font-display text-4xl leading-none font-extrabold text-gold sm:text-5xl">{title}</h2>
      {text && <p className="mt-3 text-lg text-muted">{text}</p>}
    </Reveal>
  );
}
