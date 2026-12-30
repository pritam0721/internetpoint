"use client";
import { usePathname, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Bell, ConciergeBell, Home, Info, Menu, Phone, ShoppingBag, MapPin, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LanguageToggle, useLang } from "@/components/Language";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, navLinks, waLink } from "@/data/content";
import { ui } from "@/data/ui";
import { scrollToId } from "@/lib/utils";

const icons: Record<string, LucideIcon> = { home: Home, service: ConciergeBell, product: ShoppingBag, about: Info, contact: MapPin };

/** Thumb-height navigation for phones and tablets. */
export function MobileActionBar() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Move only after the sheet has closed and released the page scroll lock.
  const go = (href: string) => {
    pending.current = href;
    setOpen(false);
  };

  return (
    <div className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 lg:hidden">
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-[auto_1fr_1fr] gap-2 rounded-full border border-cyan/25 bg-surface/90 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="min-h-12 w-12 px-0" aria-label={t(ui.menu)}>
              <Menu aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent
            closeLabel={t(ui.close)}
            onCloseAutoFocus={(e) => {
              const href = pending.current;
              if (!href) return;
              e.preventDefault();
              pending.current = null;
              const [path, hash] = href.split("#");
              if (hash && path === pathname) {
                requestAnimationFrame(() => scrollToId(hash));
                window.history.replaceState(window.history.state, "", href);
              } else router.push(href);
            }}
          >
            <SheetTitle className="display text-2xl font-extrabold text-gold">{t(ui.menu)}</SheetTitle>
            <ul className="mt-4">
              {[...navLinks.map((l) => ({ href: `/#${l.id}`, label: l.label, Icon: icons[l.id] })), { href: "/updates", label: ui.updates, Icon: Bell }].map(
                ({ href, label, Icon }) => (
                  <li key={href} className="border-b border-white/10">
                    <button type="button" onClick={() => go(href)} className="flex min-h-13 w-full cursor-pointer items-center gap-4 text-left text-lg font-semibold">
                      <Icon className="size-5 shrink-0 text-cyan" aria-hidden />
                      {t(label)}
                    </button>
                  </li>
                ),
              )}
            </ul>
            <LanguageToggle full className="mt-5" />
          </SheetContent>
        </Sheet>
        <Button asChild variant="gold" className="min-h-12 px-3">
          <a href={business.tel}>
            <Phone aria-hidden /> {t(ui.call)}
          </a>
        </Button>
        <Button asChild className="min-h-12 px-3">
          <a href={waLink(lang)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> {t(ui.whatsapp)}
          </a>
        </Button>
      </div>
    </div>
  );
}
