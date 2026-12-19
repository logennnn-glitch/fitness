import { Plus } from "lucide-react";
import { FAQ } from "@/lib/site";
import { Reveal } from "./ui/Reveal";

export function FAQSection() {
  return (
    <section id="faq" className="section-pad bg-alabaster text-obsidian">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <Reveal>
          <p className="eyebrow text-steel-600">Good to know</p>
          <h2 className="mt-4 font-display text-[clamp(3rem,6.5vw,5.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.025em]">
            Questions?
            <br />
            Answered.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="divide-y divide-zinc-300 border-y border-zinc-300">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl font-bold uppercase tracking-wide marker:hidden [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian">
                  {f.q}
                  <Plus className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-zinc-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
