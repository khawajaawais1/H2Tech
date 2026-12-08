"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { SALE_DISCOUNT, pad, useSaleCountdown, type TimeLeft } from "./sale";

// Fixed (not random) so server and client render the same snowfall.
const snowflakes = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 2 + (i % 4),
  duration: 9 + ((i * 7) % 9),
  delay: -((i * 1.7) % 12),
  drift: i % 2 ? 18 : -18,
  opacity: 0.35 + (i % 5) * 0.12,
}));

const ornaments = [
  { left: "6%", length: 46, color: "#C11212", size: 18, delay: 0, mobile: true },
  { left: "15%", length: 26, color: "#F5C451", size: 14, delay: 0.6, mobile: false },
  { left: "24%", length: 30, color: "#ffffff", size: 12, delay: 1.1, mobile: false },
  { left: "76%", length: 36, color: "#F5C451", size: 13, delay: 0.3, mobile: false },
  { left: "85%", length: 66, color: "#C11212", size: 17, delay: 0.9, mobile: false },
  { left: "94%", length: 40, color: "#F5C451", size: 15, delay: 0.4, mobile: true },
];

const Ornament = ({ color, size }: { color: string; size: number }) => (
  <svg width={size} height={size + 5} viewBox="0 0 20 25" aria-hidden="true">
    <rect x="7" y="0" width="6" height="5" rx="1" fill="#d8b453" />
    <circle cx="10" cy="15" r="9.5" fill={color} />
    <path d="M2 13.5c5 2 11 2 16 0" stroke="rgba(255,255,255,.45)" strokeWidth="1.4" fill="none" />
    <circle cx="6.5" cy="11" r="2.2" fill="#fff" opacity=".55" />
  </svg>
);

const ChristmasBanner = () => {
  const t = useTranslations("campaigns");
  const locale = useLocale();
  const timeLeft = useSaleCountdown();

  if (timeLeft === null) return null;

  const percent = `-${Math.round(SALE_DISCOUNT * 100)}%`;
  const units: { key: keyof TimeLeft; label: string }[] = [
    { key: "days", label: t("sale_days") },
    { key: "hours", label: t("sale_hours") },
    { key: "minutes", label: t("sale_minutes") },
    { key: "seconds", label: t("sale_seconds") },
  ];
  const contactHref = `/${locale}/contact?topic=${encodeURIComponent("Project Request")}&message=${encodeURIComponent(t("xmas_contactMessage"))}`;

  return (
    <section
      aria-label={t("xmas_title")}
      className="relative overflow-hidden bg-[#030620] px-5 pb-10 pt-16 text-white sm:px-8 sm:pb-12 sm:pt-20 md:pb-14"
    >
      <style>{`
        @keyframes xmSnow { from { transform: translate3d(0,-12px,0); } to { transform: translate3d(var(--drift),900px,0); } }
        @keyframes xmSwing { 0%,100% { transform: rotate(5deg); } 50% { transform: rotate(-5deg); } }
        @keyframes xmTag { 0%,100% { transform: rotate(-7deg) translateY(0); } 50% { transform: rotate(-3deg) translateY(-8px); } }
        @keyframes xmShine { 0% { transform: translateX(-120%) skewX(-20deg); } 60%,100% { transform: translateX(320%) skewX(-20deg); } }
        @keyframes xmPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(193,18,18,.55); } 50% { box-shadow: 0 0 0 12px rgba(193,18,18,0); } }
        @keyframes xmTwinkle { 0%,100% { opacity: .25; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.15); } }
        @keyframes xmIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes xmTick { from { transform: translateY(-30%); opacity: .2; } to { transform: none; opacity: 1; } }
        .xm-in { animation: xmIn .7s ease-out both; }
        .xm-tick { animation: xmTick .35s ease-out; }
        @media (prefers-reduced-motion: reduce) { .xm-anim { animation: none !important; } }
      `}</style>

      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 25%, rgba(38,72,255,0.25) 0%, transparent 42%), radial-gradient(circle at 85% 80%, rgba(193,18,18,0.42) 0%, transparent 48%), radial-gradient(circle at 50% 0%, rgba(245,196,81,0.12) 0%, transparent 40%), linear-gradient(160deg, #030620 0%, #050A30 45%, #0B1245 100%)",
        }}
      />

      {/* Snowfall */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {snowflakes.map((f, i) => (
          <span
            key={i}
            className="xm-anim absolute -top-3 rounded-full bg-white"
            style={
              {
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                "--drift": `${f.drift}px`,
                animation: `xmSnow ${f.duration}s linear ${f.delay}s infinite`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Light garland + hanging ornaments */}
      <svg className="pointer-events-none absolute inset-x-0 top-0 h-10 w-full" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 6 Q125 34 250 10 T500 10 T750 10 T1000 6" stroke="rgba(255,255,255,.25)" strokeWidth="1.5" fill="none" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-1 flex justify-around px-6" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className="xm-anim h-2 w-2 rounded-full"
            style={{
              background: ["#F5C451", "#ff4d4d", "#7fd3ff"][i % 3],
              boxShadow: `0 0 10px ${["#F5C451", "#ff4d4d", "#7fd3ff"][i % 3]}`,
              marginTop: `${8 + ((i * 13) % 14)}px`,
              animation: `xmTwinkle ${1.6 + (i % 4) * 0.4}s ease-in-out ${(i % 5) * 0.3}s infinite`,
            }}
          />
        ))}
      </div>
      {ornaments.map((o) => (
        <div
          key={o.left}
          aria-hidden="true"
          className={`xm-anim pointer-events-none absolute top-0 flex-col items-center ${o.mobile ? "flex" : "hidden md:flex"}`}
          style={{ left: o.left, transformOrigin: "top center", animation: `xmSwing ${3 + o.delay}s ease-in-out ${o.delay}s infinite` }}
        >
          <span className="w-px bg-gradient-to-b from-white/10 to-white/50" style={{ height: o.length }} />
          <Ornament color={o.color} size={o.size} />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F5C451]/70 to-transparent" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        {/* Offer */}
        <div className="xm-in text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C451]/30 bg-[#F5C451]/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F5C451]">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
            </svg>
            {t("xmas_eyebrow")}
          </span>

          <h2 className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start">
            <span className="text-[2.5rem] font-black leading-none tracking-tight sm:text-6xl">
              {t("xmas_titlePre")}{" "}
              <span className="bg-gradient-to-r from-[#ff4d4d] via-[#ff8a8a] to-[#F5C451] bg-clip-text text-transparent">
                {t("xmas_titleHighlight")}
              </span>
            </span>

            {/* Gift tag */}
            <span className="xm-anim relative inline-flex" style={{ animation: "xmTag 4s ease-in-out infinite" }}>
              <span className="relative inline-flex items-center overflow-hidden rounded-l-md rounded-r-2xl border-2 border-[#F5C451] bg-gradient-to-br from-[#E01B1B] to-[#8f0a0d] py-1.5 pl-7 pr-4 text-3xl font-black leading-none shadow-[0_12px_30px_-8px_rgba(193,18,18,0.8)] sm:text-5xl">
                <span className="absolute left-2 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-[#F5C451] bg-[#030620]" />
                {percent}
                <span className="xm-anim absolute inset-y-0 left-0 w-1/3 bg-white/30" style={{ animation: "xmShine 3.4s ease-in-out infinite" }} />
              </span>
            </span>
          </h2>

          <p className="mt-5 text-lg font-bold sm:text-2xl">
            {t("xmas_offerPre")}{" "}
            <span className="text-[#F5C451]">{t("xmas_offerHighlight")}</span>
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base lg:mx-0">
            {t("xmas_description")}
          </p>
          <p className="mt-2 text-xs text-white/45">{t("sale_excludes")}</p>
        </div>

        {/* Countdown + CTA */}
        <div
          className="xm-in relative rounded-2xl border border-white/10 bg-white/[0.05] p-5 pt-6 backdrop-blur-sm sm:p-6 sm:pt-7"
          style={{ animationDelay: ".15s" }}
        >
          {/* Ribbon wrapped around the card */}
          <span className="pointer-events-none absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-gradient-to-b from-[#C11212]/0 via-[#C11212]/25 to-[#C11212]/0" aria-hidden="true" />
          <span className="pointer-events-none absolute -top-4 left-1/2 flex -translate-x-1/2 items-end gap-0.5" aria-hidden="true">
            <span className="h-5 w-6 -rotate-[25deg] rounded-[60%_40%_40%_60%] border-2 border-[#F5C451] bg-[#C11212]" />
            <span className="mb-0.5 h-3 w-3 rounded-full border-2 border-[#F5C451] bg-[#E01B1B]" />
            <span className="h-5 w-6 rotate-[25deg] rounded-[40%_60%_60%_40%] border-2 border-[#F5C451] bg-[#C11212]" />
          </span>

          <p className="relative text-center text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">{t("sale_endsIn")}</p>

          <div className="relative mt-4 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
            {units.map(({ key, label }) => (
              <div key={key} className="relative pt-1.5">
                {/* Snow cap */}
                <span className="absolute inset-x-1 top-0 z-10 h-3 rounded-t-full rounded-b-[40%] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2)]" />
                <div className="flex aspect-square flex-col items-center justify-center rounded-xl border border-[#F5C451]/25 bg-gradient-to-b from-[#121a4d] to-[#070c2c] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <span
                    key={timeLeft ? timeLeft[key] : "x"}
                    className={`text-2xl font-black tabular-nums leading-none sm:text-4xl ${key === "seconds" ? "xm-tick text-[#ff4d4d]" : ""}`}
                  >
                    {timeLeft ? pad(timeLeft[key]) : "--"}
                  </span>
                  <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C451]/80 sm:text-[10px]">{label}</span>
                </div>
              </div>
            ))}
          </div>

          <Link
            href={contactHref}
            className="group relative mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C11212] to-[#E01B1B] text-sm font-bold text-white ring-1 ring-[#F5C451]/40 transition hover:brightness-110"
            style={{ animation: "xmPulse 2.4s ease-in-out infinite" }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="8" width="18" height="13" rx="2" />
              <path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S10 8 12 8c2 0 6-.5 6-1.5S14 4 12 8z" />
            </svg>
            {t("xmas_cta")}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>

          <p className="relative mt-3 text-center text-xs text-white/60">{t("xmas_validUntil")}</p>
        </div>
      </div>
    </section>
  );
};

export default ChristmasBanner;
