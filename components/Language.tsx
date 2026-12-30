"use client";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { pick, type Lang, type Text } from "@/lib/text";
import { ui } from "@/data/ui";
import { cn } from "@/lib/utils";

const STORE = "ip-lang";

/** Runs in <head> so a returning Bengali reader never sees an English flash. Keep in sync with readLang(). */
export const langBootScript = `try{var q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('${STORE}'),l=q==='bn'||q==='en'?q:s||((navigator.language||'').indexOf('bn')===0?'bn':'en');if(l==='bn')document.documentElement.classList.add('lang-pending')}catch(e){}`;

function readLang(): Lang {
  const query = new URLSearchParams(window.location.search).get("lang");
  if (query === "bn" || query === "en") return query;
  try {
    const saved = localStorage.getItem(STORE);
    if (saved === "bn" || saved === "en") return saved;
  } catch {}
  return navigator.language?.startsWith("bn") ? "bn" : "en";
}

type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: (text: Text) => string; num: (n: number) => string };
const LanguageContext = createContext<Ctx | null>(null);

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState<Lang>("en");

  useLayoutEffect(() => {
    const initial = readLang();
    setState(initial);
    // Someone who opens a shared "?lang=bn" link stays in Bengali.
    if (new URLSearchParams(window.location.search).has("lang")) {
      try {
        localStorage.setItem(STORE, initial);
      } catch {}
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.remove("lang-pending");
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(STORE, next);
    } catch {}
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      window.history.replaceState(window.history.state, "", url);
    }
    // Bengali and English differ in length, so hold the reader's place on the page.
    const anchor = [...document.querySelectorAll<HTMLElement>("main section")].find((el) => el.getBoundingClientRect().bottom > 96);
    const before = anchor?.getBoundingClientRect().top ?? 0;
    flushSync(() => setState(next));
    if (!anchor || window.scrollY === 0) return;
    const restore = () => window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: "instant" });
    restore();
    document.fonts.ready.then(() => requestAnimationFrame(restore));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (text) => pick(text, lang),
      num: (n) => n.toLocaleString(lang === "bn" ? "bn-IN" : "en-IN"),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function LanguageToggle({ className, full = false }: { className?: string; full?: boolean }) {
  const { lang, setLang, t } = useLang();
  const options = [
    { id: "en" as const, label: "EN" },
    { id: "bn" as const, label: "বাংলা" },
  ];
  return (
    <>
      {!full && (
        <button
          type="button"
          onClick={() => setLang(lang === "en" ? "bn" : "en")}
          aria-label={t(ui.switchLabel)}
          className={cn("inline-flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded-full border border-cyan/30 px-3 text-sm font-semibold sm:hidden", className)}
        >
          <span lang={lang === "en" ? "bn" : "en"}>{lang === "en" ? "বাংলা" : "EN"}</span>
        </button>
      )}
      <div role="group" aria-label={t(ui.switchLabel)} className={cn("rounded-full border border-cyan/30 p-0.5", full ? "grid grid-cols-2" : "hidden sm:flex", className)}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            lang={o.id}
            aria-pressed={lang === o.id}
            onClick={() => setLang(o.id)}
            className="min-h-11 min-w-12 cursor-pointer rounded-full px-3 text-sm font-semibold text-muted transition-colors hover:text-white aria-pressed:bg-cyan aria-pressed:text-ink"
          >
            {o.label}
          </button>
        ))}
      </div>
    </>
  );
}
