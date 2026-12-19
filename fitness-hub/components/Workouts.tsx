"use client";

import { useState } from "react";
import { ArrowUpRight, Flame, Target, Timer } from "lucide-react";
import { WORKOUTS, WORKOUT_FILTERS, type WorkoutCategory } from "@/lib/site";
import { Reveal } from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";

export function Workouts() {
  const [filter, setFilter] = useState<"ALL" | WorkoutCategory>("ALL");
  const list = filter === "ALL" ? WORKOUTS : WORKOUTS.filter((w) => w.category === filter);

  return (
    <section id="workouts" className="section-pad relative overflow-hidden bg-obsidian">
      <div aria-hidden className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-white/[0.035] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-steel-400">Workout modalities</p>
            <h2 className="mt-4 font-display text-[clamp(3rem,7vw,5.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.025em]">
              Start your <span className="text-ember-400">workout</span>
            </h2>
          </div>
          <p className="max-w-sm text-steel-400">Four ways to train, one community. Find the sessions that fit your goals.</p>
        </Reveal>

        <div role="tablist" aria-label="Filter workouts" className="mt-10 flex flex-wrap gap-2">
          {WORKOUT_FILTERS.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`chamfer chamfer-sm px-5 py-2.5 font-display text-[1.02rem] font-bold uppercase tracking-[0.06em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active ? "bg-white text-obsidian" : "bg-steel-700 text-steel-300 hover:bg-steel-600 hover:text-white"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" role="tabpanel">
          {list.map((w, i) => (
            <a
              key={w.name}
              href="#pricing"
              aria-label={`${w.name}: ${w.category}, ${w.duration}. See presale plans`}
              className="card-glow group block animate-[fadeUp_.5s_ease_both] outline-none"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <article className="metal-frame chamfer h-full">
                <div className="metal-inner brushed relative flex h-full min-h-[18rem] flex-col overflow-hidden p-6 transition duration-300 group-hover:bg-[#1e1e22] sm:min-h-[22rem]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ember/0 blur-3xl transition duration-500 group-hover:bg-ember/20"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="rounded-sm border border-steel-600 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-steel-300 transition group-hover:border-ember/60 group-hover:text-ember-300">
                      {w.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-steel-300">
                      <Timer className="h-3.5 w-3.5" /> {w.duration}
                    </span>
                  </div>

                  <h3 className="relative mt-10 font-display text-[3.2rem] font-extrabold uppercase leading-[0.9] tracking-[-0.025em] transition-[letter-spacing] duration-300 group-hover:tracking-[0.06em]">
                    {w.name}
                  </h3>
                  <p className="relative mt-4 text-sm leading-relaxed text-steel-400">{w.blurb}</p>

                  <div className="relative mt-auto pt-8">
                    <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-steel-300">
                      <Target className="h-3.5 w-3.5" /> {w.focus}
                    </p>
                    <div className="flex items-center gap-3">
                      <Flame className="h-4 w-4 text-white transition group-hover:text-ember" aria-hidden />
                      <div className="flex flex-1 gap-1.5" role="img" aria-label={`Intensity ${w.intensity} out of 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span
                            key={n}
                            className={`h-1.5 flex-1 -skew-x-[20deg] transition-colors duration-300 ${
                              n <= w.intensity ? "bg-white group-hover:bg-ember" : "bg-steel-700"
                            }`}
                            style={{ transitionDelay: `${n * 40}ms` }}
                          />
                        ))}
                      </div>
                      <span
                        aria-hidden
                        className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center border border-steel-600 text-white transition duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-obsidian"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-steel-700 pt-6">
          <p className="text-sm text-steel-400">Session line-up and timetable will be confirmed before opening.</p>
          <ButtonLink href="#pricing" variant="outline">
            See presale pricing
          </ButtonLink>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
