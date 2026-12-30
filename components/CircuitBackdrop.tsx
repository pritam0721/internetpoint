/*
 * The circuit traces from the logo, carried out to the screen edges.
 * Each trace draws in once, then a light pulse travels toward the handshake.
 * Pure CSS animation, so it stays smooth on low-end phones.
 */
const traces = [
  { d: "M0 70H90L150 130H215", end: [215, 130], delay: 0 },
  { d: "M0 150H45L120 225V262", end: [120, 262], delay: 1.6 },
  { d: "M95 0V45L170 120V175", end: [170, 175], delay: 0.8 },
  { d: "M0 300H60L98 338H150", end: [150, 338], delay: 2.4 },
  { d: "M190 0V40L250 100", end: [250, 100], delay: 3.1 },
  { d: "M0 420H35L75 380", end: [75, 380], delay: 1.2 },
] as const;

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 270 440" fill="none" className={className} aria-hidden focusable="false">
      {traces.map((t) => (
        <g key={t.d}>
          <path d={t.d} pathLength={1} className="trace" />
          <path d={t.d} pathLength={1} className="pulse" style={{ animationDelay: `${t.delay + 1.2}s` }} />
          <circle cx={t.end[0]} cy={t.end[1]} r={5} className="pad" />
        </g>
      ))}
    </svg>
  );
}

export function CircuitBackdrop() {
  const size = "absolute top-16 w-[38vw] max-w-[430px] min-w-[120px]";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="hero-glow" />
      <Corner className={`${size} left-0 opacity-40 md:opacity-70 lg:opacity-30`} />
      <Corner className={`${size} right-0 -scale-x-100 opacity-40 md:opacity-70 lg:opacity-30`} />
    </div>
  );
}
