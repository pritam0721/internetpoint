import { Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CircuitBackdrop } from "@/components/CircuitBackdrop";
import { Magnetic } from "@/components/Motion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, heroStats } from "@/data/content";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col items-center justify-center px-4 pt-20 pb-28 text-center md:pb-16">
      <CircuitBackdrop />
      <div className="relative flex w-full max-w-3xl flex-col items-center">
        <Badge className="rise text-[0.8rem] sm:text-sm">10+ Years Serving Hasnabad-Taki • Baral Villa</Badge>

        <div className="float mt-6 [@media(max-height:700px)]:hidden">
          <img src="/logo-mark.png" alt="" width={540} height={412} className="h-auto w-32 drop-shadow-[0_0_28px_rgba(0,229,255,0.45)] sm:w-44" />
        </div>

        <h1 className="sheen rise mt-4 font-display text-[clamp(3.5rem,19vw,9rem)] leading-[0.9] font-extrabold [animation-delay:80ms] md:whitespace-nowrap">
          {business.name}
        </h1>

        <p className="rise mt-4 max-w-xl text-lg leading-relaxed text-white [animation-delay:160ms] sm:text-xl">
          {business.tagline} — <span className="text-muted">Fast, reliable government, banking, travel, and printing services led by Raja Da &amp; team.</span>
        </p>

        <div className="rise mt-7 flex w-full flex-col gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
          <Magnetic>
            <Button asChild size="lg" className="w-full">
              <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild size="lg" variant="gold" className="w-full">
              <a href={business.tel}>
                <Phone aria-hidden /> Call {business.phoneDisplay}
              </a>
            </Button>
          </Magnetic>
        </div>

        <ul className="rise mt-8 grid w-full grid-cols-3 gap-2 [animation-delay:320ms] sm:gap-3">
          {heroStats.map(({ label, icon: Icon }) => (
            <li key={label} className="glass flex flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3 text-xs leading-tight font-medium sm:flex-row sm:gap-2 sm:text-sm">
              <Icon className="size-5 shrink-0 text-cyan" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
