"use client";
import { useLang } from "@/components/Language";
import { business } from "@/data/content";

export function Footer() {
  const { t, num } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-cyan/15 px-4 pt-10 pb-[calc(7rem+env(safe-area-inset-bottom))] text-center lg:pb-10">
      <img src="/logo.png" alt="Internet Point logo" width={640} height={640} loading="lazy" className="mx-auto size-36" />
      <p className="footer-tagline mt-4 text-sm">{t(business.tagline)}</p>
      <p className="mt-3 text-sm text-muted" suppressHydrationWarning>
        © {num(year).replace(/,/g, "")} {business.name}
      </p>
    </footer>
  );
}
