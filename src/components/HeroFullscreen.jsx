import { useEffect, useState } from "react";

function BigCountdown({ targetDate }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <p
      className="mt-6 font-display text-[2.5rem] font-medium uppercase leading-none tracking-[0.08em] text-white tabular-nums sm:text-6xl md:mt-8 md:text-7xl lg:text-8xl"
      aria-live="polite"
    >
      {pad(time.d)}D:{pad(time.h)}H:{pad(time.m)}M:{pad(time.s)}S
    </p>
  );
}

export default function HeroFullscreen({ hero }) {
  const ctas = hero.ctas ?? (hero.cta ? [hero.cta] : []);

  return (
    <section
      id={hero.id ? `${hero.id}-hero` : undefined}
      className="relative h-[calc(100svh-36px)] min-h-[560px] w-full overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-900"
        aria-hidden
      />

      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${
          hero.retro ? "sepia-[0.35] contrast-[1.08] saturate-[0.85]" : ""
        }`}
        style={{
          backgroundImage: `url(${hero.image})`,
          backgroundPosition: hero.imagePosition || "center",
        }}
        role="img"
        aria-label={hero.title}
      />

      {hero.retro && (
        <div
          className="pointer-events-none absolute inset-0 bg-amber-900/15 mix-blend-multiply"
          aria-hidden
        />
      )}

      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-4 pb-12 text-center md:pb-16 lg:pb-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/90">
          {hero.status}
        </p>
        <h2 className="mt-3 max-w-4xl font-display text-3xl font-medium uppercase tracking-[0.06em] text-white sm:text-4xl md:text-5xl lg:text-6xl">
          {hero.title}
        </h2>

        {hero.subtitle && (
          <p className="mt-2 font-display text-lg uppercase tracking-wide text-white/80 md:text-xl">
            {hero.subtitle}
          </p>
        )}

        {hero.countdown && (
          <BigCountdown targetDate={hero.countdownTarget || "2026-06-01T00:00:00"} />
        )}

        {ctas.length > 0 && (
          <div
            className={`mt-8 flex flex-col gap-3 sm:gap-4 md:mt-10 ${
              ctas.length > 1 ? "sm:flex-row" : ""
            }`}
          >
            {ctas.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                className="min-w-[180px] border border-white/25 bg-black/40 px-10 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black md:min-w-[200px]"
              >
                {cta.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
