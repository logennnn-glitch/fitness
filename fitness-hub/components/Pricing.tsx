"use client";

import { ArrowRight, Check } from "lucide-react";
import { PLANS, PRESALE_TERMS } from "@/lib/site";
import { WA_GENERAL } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/icons";
import { Reveal } from "./ui/Reveal";
import { useReservation } from "./ReservationProvider";

export function Pricing() {
  const { open } = useReservation();

  return (
    <section id="pricing" className="section-pad relative overflow-hidden bg-obsidian">
      <div aria-hidden className="absolute left-1/2 top-0 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-white/[0.045] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-steel-400">Grand Opening • January 2027</p>
          <h2 className="mt-4 font-display text-[clamp(3rem,7.5vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.025em]">
            Founding member <span className="text-ember-400">presale</span>
          </h2>
          <p className="mt-5 text-lg text-steel-300">Be among the first to join our fitness community. Limited presale spots.</p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-6xl items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 110} className={p.highlight ? "relative lg:-my-5" : ""}>
              {p.highlight && (
                <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 animate-emberPulse rounded-full bg-ember/10 blur-3xl" />
              )}
              <div className={`card-glow h-full ${p.highlight ? "ember-halo" : ""}`}>
              <article
                className={`metal-frame chamfer chamfer-lg group relative h-full ${p.highlight ? "metal-frame-ember" : ""}`}
              >
                <div className={`metal-inner brushed flex h-full flex-col p-7 sm:p-9 ${p.highlight ? "bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.12),transparent_60%),#1d1d21]" : ""}`}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-steel-300">{p.name}</h3>
                    {p.badge && (
                      <span className="chamfer chamfer-sm inline-flex items-center gap-1.5 bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.06em] text-obsidian">
                        <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-ember" />
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-6">
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span className="whitespace-nowrap text-white font-display text-[clamp(2.8rem,3.6vw,3.5rem)] tracking-[-0.03em] font-extrabold leading-none">{p.price}</span>
                      <span className="font-display text-xl font-semibold uppercase tracking-wide text-steel-400">{p.period}</span>
                    </p>
                    <p className="mt-2 text-sm text-steel-400">
                      Normal <s className="decoration-steel-400">{p.normalPrice}</s>
                      {p.normalNote ? <span> {p.normalNote}</span> : null}
                    </p>
                  </div>

                  <p className="mt-5 text-steel-300">{p.blurb}</p>
                  <ul className="mt-6 space-y-3 border-t border-steel-700 pt-6 text-sm text-steel-300">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlight ? "text-ember" : "text-white"}`} strokeWidth={2.5} /> <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Button variant={p.highlight ? "primary" : "outline"} size="lg" className="w-full" onClick={() => open(p.id)}>
                      Claim Presale Spot <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </article>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-4 text-center">
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-[0.06em] text-steel-300 underline-offset-8 transition hover:text-white hover:underline"
          >
            <WhatsAppIcon className="h-5 w-5 text-wa" /> Questions? Chat with us on WhatsApp
          </a>
          <p className="text-xs leading-relaxed text-steel-400">{PRESALE_TERMS}</p>
        </Reveal>
      </div>
    </section>
  );
}
