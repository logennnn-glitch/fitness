import { CalendarDays, Dumbbell, Sparkles, Users } from "lucide-react";
import { PILLARS } from "@/lib/site";
import { Reveal } from "./ui/Reveal";

const ICONS = { dumbbell: Dumbbell, users: Users, sparkles: Sparkles, calendar: CalendarDays };

export function PillarStrip() {
  return (
    <section id="why" aria-label="Why Fitness Hub" className="relative bg-carbon brushed">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-px overflow-hidden bg-steel-700 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <Reveal key={p.title} delay={i * 90} className="group bg-gunmetal p-7 transition-colors duration-300 hover:bg-[#1f1f23] lg:p-8">
                <Icon strokeWidth={1.4} className="h-10 w-10 text-white transition duration-300 group-hover:-translate-y-1" />
                <h3 className="mt-5 font-display text-[1.65rem] font-bold uppercase leading-[1.05] tracking-wide">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-400">{p.text}</p>
                <span aria-hidden className="mt-5 block h-px w-10 bg-steel-600 transition-all duration-300 group-hover:w-20 group-hover:bg-white" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
