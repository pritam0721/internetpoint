"use client";
import { useRef, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, categories, navLinks } from "@/data/content";
import { scrollToId } from "@/lib/utils";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-cyan bg-black shadow-[0_0_14px_rgba(0,229,255,0.35)]">
        <img src="/logo-mark.png" alt="" width={30} height={23} />
      </span>
      <span className="font-display text-xl leading-none font-extrabold tracking-wide whitespace-nowrap text-gold">
        {business.name}
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);

  // Scroll only after the sheet has closed and released the page scroll lock.
  const go = (id: string, category?: string) => {
    pending.current = id;
    if (category) window.dispatchEvent(new CustomEvent("ip:category", { detail: category }));
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-cyan/15 bg-ink/75 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <a href="#top" className="flex min-h-11 items-center rounded-full">
          <Logo />
        </a>

        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="inline-flex min-h-11 items-center rounded-full px-4 font-medium text-muted transition-colors hover:text-cyan">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Button asChild className="hidden md:inline-flex">
          <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
        </Button>

        <div className="flex items-center gap-1 md:hidden">
          <Button asChild variant="outline" size="icon">
            <a href={business.tel} aria-label={`Call ${business.phoneDisplay}`}>
              <Phone aria-hidden />
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent
              onCloseAutoFocus={(e) => {
                const id = pending.current;
                if (!id) return;
                e.preventDefault();
                pending.current = null;
                requestAnimationFrame(() => scrollToId(id));
              }}
            >
              <SheetTitle className="font-display text-2xl font-extrabold text-gold">{business.name}</SheetTitle>
              <div className="mt-8 flex flex-col text-lg">
                <Accordion type="single" collapsible>
                  <AccordionItem value="services" className="border-b border-white/10">
                    <AccordionTrigger className="font-semibold">Services</AccordionTrigger>
                    <AccordionContent>
                      {[{ id: "all", label: "All Services" }, ...categories].map((c) => (
                        <button key={c.id} onClick={() => go("services", c.id)} className="flex min-h-11 w-full cursor-pointer items-center pl-3 text-left text-base text-muted hover:text-cyan">
                          {c.label}
                        </button>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                {navLinks.slice(1).map((l) => (
                  <button key={l.id} onClick={() => go(l.id)} className="flex min-h-12 cursor-pointer items-center border-b border-white/10 text-left font-semibold">
                    {l.label}
                  </button>
                ))}
              </div>
              <div className="mt-8 grid gap-3">
                <Button asChild>
                  <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> Chat on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="gold">
                  <a href={business.tel}>
                    <Phone aria-hidden /> Call {business.phoneDisplay}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
