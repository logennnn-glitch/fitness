import { SITE } from "@/lib/site";
import { HeroActions } from "./HeroActions";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-obsidian">
      {/* Backdrop with a slow settle-in zoom. Photo supplied by the client; replace /public/hero-bg.(webp|jpg) to change it. */}
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div
          className="absolute inset-0 animate-heroZoom bg-cover bg-center will-change-transform"
          style={{ backgroundImage: 'image-set(url("/hero-bg.webp") type("image/webp"), url("/hero-bg.jpg") type("image/jpeg"))' }}
        />
      </div>
      {/* Readability: darker on the headline side, photo shows through on the right */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian/90 via-obsidian/60 to-obsidian/25" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgba(9,9,11,0.35)_65%,rgba(9,9,11,0.85)_100%)]" />
      {/* Warm accent light */}
      <div
        aria-hidden
        className="absolute -z-10 animate-emberPulse"
        style={{ inset: 0, background: "radial-gradient(circle at 78% 22%, rgba(249,115,22,0.10) 0%, rgba(249,115,22,0.03) 28%, transparent 55%)" }}
      />
      <div aria-hidden className="absolute bottom-0 left-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-ember/50 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-obsidian to-transparent" />

      <div className="mx-auto grid min-h-[calc(100svh-104px)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-6 lg:px-8 lg:py-20">
        <div>
          <div className="load-up" style={{ ["--d" as string]: "80ms" }}>
            <span className="inline-flex items-center gap-2.5 bg-white px-4 py-2 font-display text-sm font-bold uppercase tracking-[0.08em] text-obsidian sm:text-[0.95rem]">
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-ember" />
              {SITE.openingShort}
            </span>
          </div>

          <h1
            aria-label="Train. Transform. Thrive."
            className="mt-6 font-display text-[clamp(3.4rem,10vw,8.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.035em]"
          >
            {["Train.", "Transform.", "Thrive."].map((word, i) => (
              <span key={word} aria-hidden className="block overflow-hidden pb-[0.04em]">
                <span className={`mask-rise ${i === 2 ? "text-ember-400" : ""}`} style={{ ["--d" as string]: `${260 + i * 150}ms` }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="load-up mt-7 max-w-xl text-lg leading-relaxed text-steel-300 sm:text-xl" style={{ ["--d" as string]: "480ms" }}>
            Local Community. World-Class Performance. Lock in your Founding Member Presale rate before doors open.
          </p>

          <div className="load-up" style={{ ["--d" as string]: "680ms" }}>
            <HeroActions />
          </div>
        </div>

        <div className="load-up mx-auto w-full max-w-[300px] lg:max-w-[330px]" style={{ ["--d" as string]: "420ms" }}>
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}
