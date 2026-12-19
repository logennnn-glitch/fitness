import { MARQUEE_ITEMS } from "@/lib/site";

export function Marquee() {
  const row = (
    <>
      {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((t, i) => (
        <span key={`${t}-${i}`} className="flex shrink-0 items-center">
          <span className="px-8 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold uppercase leading-none tracking-[-0.025em]">{t}</span>
          <span aria-hidden className="text-2xl text-ember">
            ◆
          </span>
        </span>
      ))}
    </>
  );
  return (
    <div className="marquee relative overflow-hidden bg-white py-5 text-obsidian" role="marquee" aria-label={MARQUEE_ITEMS.join(". ")}>
      <div className="marquee-mask">
        <div className="marquee-track flex w-max animate-marquee will-change-transform" aria-hidden>
          <div className="flex shrink-0">{row}</div>
          <div className="flex shrink-0">{row}</div>
        </div>
      </div>
    </div>
  );
}
