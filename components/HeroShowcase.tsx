"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Rotate3d } from "lucide-react";
import { useDetail } from "@/components/Detail";
import { useLang } from "@/components/Language";
import { ui } from "@/data/ui";
import { cn } from "@/lib/utils";

// The 3D library is only downloaded when it is going to be used.
const Showcase3D = dynamic(() => import("@/components/three/Showcase3D"), { ssr: false });

/** If WebGL fails, the poster simply stays. */
class Boundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Nav = Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };

/** auto: load by itself. ask: offer a button. off: poster only. */
function choose3D(): "auto" | "ask" | "off" {
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "off";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
  const nav = navigator as Nav;
  const slow = nav.connection?.saveData || /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? "");
  const weak = (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4;
  return slow || weak ? "ask" : "auto";
}

export function HeroShowcase({ className }: { className?: string }) {
  const { t } = useLang();
  const { openDetail } = useDetail();
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"off" | "ask" | "load">("off");
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let idle = 0;
    const start = () => {
      const choice = choose3D();
      if (choice === "ask") setMode("ask");
      // Wait until the page has settled before fetching the 3D code.
      if (choice === "auto") idle = window.setTimeout(() => setMode("load"), 900);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={cn("flex flex-col items-center", className)}>
      <div ref={box} className="relative aspect-[4/3] w-[min(100%,calc(34svh*1.333))] min-w-60 lg:w-full" role="img" aria-label={t(ui.stageLabel)}>
        <div className="stage-ring" aria-hidden />
        <div className="stage-floor" aria-hidden />
        <img
          src="/posters/hero.webp"
          alt=""
          width={1000}
          height={750}
          fetchPriority="high"
          className={cn("absolute inset-0 size-full object-contain transition-opacity duration-700", ready && "opacity-0")}
        />
        {mode === "load" && (
          <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
            <Boundary
              onError={() => {
                setReady(false);
                setMode("off");
              }}
            >
              <Showcase3D active={visible} onReady={() => window.setTimeout(() => setReady(true), 150)} />
            </Boundary>
          </div>
        )}
      </div>
      <figcaption className="relative mt-1 flex flex-wrap justify-center gap-2">
        {[
          { id: "mug-printing", label: ui.mugTag },
          { id: "back-cover-printing", label: ui.coverTag },
        ].map((c) => (
          <button key={c.id} type="button" onClick={() => openDetail(c.id)} aria-haspopup="dialog" className="min-h-11 cursor-pointer rounded-full border border-white/15 bg-ink/60 px-4 text-sm font-semibold transition-colors hover:border-cyan hover:text-cyan">
            {t(c.label)}
          </button>
        ))}
        {mode === "ask" && (
          <button type="button" onClick={() => setMode("load")} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-cyan/50 bg-ink/80 px-4 text-sm font-semibold">
            <Rotate3d className="size-4 text-cyan" aria-hidden /> {t(ui.view3d)}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
