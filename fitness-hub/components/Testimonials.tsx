import { BadgeCheck, Quote } from "lucide-react";
import { SHOW_SAMPLE_BADGE, TESTIMONIALS } from "@/lib/site";
import { Reveal } from "./ui/Reveal";

export function Testimonials() {
  return (
    <section id="proof" className="section-pad bg-carbon brushed">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-steel-400">What members say</p>
          <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.025em]">
            Join the <span className="text-ember-400">founding</span> crew
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="metal-frame chamfer h-full">
                <div className="metal-inner flex h-full flex-col p-7">
                  <Quote className="h-8 w-8 text-steel-600" aria-hidden />
                  <blockquote className="mt-4 text-lg leading-relaxed text-white">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto flex items-center justify-between gap-3 pt-7">
                    <span>
                      <span className="block font-display text-lg font-bold uppercase tracking-wide">{t.name}</span>
                      <span className="block text-xs uppercase tracking-[0.06em] text-steel-400">{t.detail}</span>
                    </span>
                    {t.sample && SHOW_SAMPLE_BADGE ? (
                      <span className="rounded-sm border border-steel-600 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-steel-400">Sample quote</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-white">
                        <BadgeCheck className="h-4 w-4" /> Verified
                      </span>
                    )}
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
