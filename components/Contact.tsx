"use client";
import { MapPin, Navigation, Phone, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLang } from "@/components/Language";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, maps, waLink } from "@/data/content";
import { ui } from "@/data/ui";

export function Contact() {
  const { t, lang } = useLang();
  const rows = [
    { icon: MapPin, label: ui.address, value: t(business.address), sub: t(business.postal) },
    { icon: Phone, label: ui.phone, value: business.phoneDisplay, href: business.tel },
    { icon: UserRound, label: ui.owner, value: t(business.owner) },
  ];
  return (
    <section id="contact" className="section">
      <SectionHeading title={t(ui.contactTitle)} text={t(ui.contactText)} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <Card className="h-full p-6">
            <dl className="space-y-5">
              {rows.map(({ icon: Icon, label, value, sub, href }) => (
                <div key={label.en} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-sm text-muted">{t(label)}</dt>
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
                  <Navigation aria-hidden /> {t(ui.directions)}
                </a>
              </Button>
              <Button asChild>
                <a href={waLink(lang)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {t(ui.waUs)}
                </a>
              </Button>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <div className="map-placeholder relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-cyan/25">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
              <MapPin className="size-10 text-gold" aria-hidden />
              <p className="font-semibold">{t(business.address)}</p>
            </div>
            <iframe
              src={`${maps.embed}&hl=${lang}`}
              title={t(ui.mapTitle)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)_brightness(0.95)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
