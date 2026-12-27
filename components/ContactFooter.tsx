import { MapPin, Navigation, Phone, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, maps } from "@/data/content";

export function ContactFooter() {
  const rows = [
    { icon: MapPin, label: "Address", value: `${business.address}, ${business.area}`, sub: business.postal },
    { icon: Phone, label: "Phone & WhatsApp", value: business.phoneDisplay, href: business.tel },
    { icon: UserRound, label: "Owner", value: business.owner },
  ];
  return (
    <>
      <section id="location" className="section">
        <SectionHeading title="Visit Us" text="Come to Baral Villa, or message us before you set out." />
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-6">
              <dl className="space-y-5">
                {rows.map(({ icon: Icon, label, value, sub, href }) => (
                  <div key={label} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <dt className="text-sm text-muted">{label}</dt>
                      <dd className="text-lg font-semibold">
                        {href ? <a href={href} className="inline-flex min-h-11 items-center text-gold">{value}</a> : value}
                        {sub && <span className="block text-sm font-normal text-muted">{sub}</span>}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="gold">
                  <a href={maps.directions} target="_blank" rel="noopener noreferrer">
                    <Navigation aria-hidden /> Get Directions
                  </a>
                </Button>
                <Button asChild>
                  <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp Us
                  </a>
                </Button>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="map-placeholder relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-cyan/25">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                <MapPin className="size-10 text-gold" aria-hidden />
                <p className="font-semibold">Baral Villa, Hasnabad</p>
              </div>
              {maps.embed && (
                <iframe
                  src={maps.embed}
                  title="Map showing Internet Point at Baral Villa, Hasnabad"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)_brightness(0.95)]"
                />
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-cyan/15 px-4 pt-10 pb-[calc(7rem+env(safe-area-inset-bottom))] text-center md:pb-10">
        <img src="/logo.png" alt="Internet Point logo" width={640} height={640} loading="lazy" className="mx-auto size-36" />
        <p className="mt-4 text-sm tracking-[0.18em] uppercase">{business.tagline}</p>
        <p className="mt-3 text-sm text-muted">© 2026 {business.name}</p>
      </footer>
    </>
  );
}
