"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageToggle, useLang } from "@/components/Language";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { business, navLinks, waLink } from "@/data/content";
import { ui } from "@/data/ui";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-cyan bg-black shadow-[0_0_14px_rgba(0,229,255,0.35)] sm:size-11">
        <img src="/logo-mark.png" alt="" width={28} height={21} />
      </span>
      <span className="font-display text-lg leading-none font-extrabold tracking-wide whitespace-nowrap text-gold sm:text-xl">
        {business.name}
      </span>
    </span>
  );
}

/** Which of the five sections the reader is in (home page only). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? active : "";
}

export function Navbar() {
  const { t, lang } = useLang();
  const pathname = usePathname();
  const active = useActiveSection(pathname === "/");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-cyan/15 bg-ink/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <Link href="/#home" className="flex min-h-11 items-center rounded-full">
          <Logo />
        </Link>

        <ul className="hidden items-center lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <Link
                href={`/#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center px-3 font-medium whitespace-nowrap text-muted transition-colors hover:text-white",
                  "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform",
                  active === l.id && "text-white after:scale-x-100",
                )}
              >
                {t(l.label)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <Button asChild variant="ghost" size="icon" className="border border-cyan/30">
            <Link href="/updates" aria-label={t(ui.updates)} title={t(ui.updates)} aria-current={pathname === "/updates" ? "page" : undefined}>
              <Bell aria-hidden />
            </Link>
          </Button>
          <Button asChild size="icon" className="hidden lg:inline-flex xl:w-auto xl:px-5">
            <a href={waLink(lang)} target="_blank" rel="noopener noreferrer" aria-label={t(ui.whatsapp)}>
              <WhatsAppIcon /> <span className="hidden xl:inline">{t(ui.whatsapp)}</span>
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
