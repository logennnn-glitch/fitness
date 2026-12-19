import Image from "next/image";
import { CommunityCTA } from "./CommunityCTA";
import { Reveal } from "./ui/Reveal";

const GEAR = [
  { src: "/images/equipment-1.jpg", alt: "Seated row machine" },
  { src: "/images/equipment-2.jpg", alt: "Lat pulldown machine" },
  { src: "/images/equipment-3.jpg", alt: "Chest press machine" },
  { src: "/images/equipment-4.jpg", alt: "Tricep machine" },
];

export function Community() {
  return (
    <section id="community" className="section-pad bg-alabaster text-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-steel-600">Our story</p>
              <h2 className="mt-4 font-display text-[clamp(3rem,7vw,5.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.025em]">
                Made by
                <br />
                community.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-7 max-w-xl space-y-4 text-lg leading-relaxed text-zinc-600">
                <p>
                  Fitness Hub is built on one idea: you train harder, and stay longer, when you belong. Our floor is designed for functional and
                  strength training, with coaching and a crowd that knows your name.
                </p>
                <p>
                  Whether you&apos;re lifting your first barbell or chasing a new personal best, you&apos;ll find the equipment, the space and
                  the people to keep you moving forward. Let&apos;s achieve more together.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <CommunityCTA />
            </Reveal>
          </div>

          <Reveal variant="clip" delay={120} className="relative mx-auto grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-6">
            <figure className="chamfer chamfer-lg relative aspect-[3/4] overflow-hidden bg-zinc-300">
              <Image src="/images/gym-1.jpg" alt="Fitness Hub studio floor" fill sizes="(min-width:1024px) 280px, 45vw" className="object-cover grayscale contrast-110" />
              <figcaption className="absolute bottom-0 left-7 bg-obsidian px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
                The studio floor
              </figcaption>
            </figure>
            <figure className="chamfer chamfer-lg relative mt-12 aspect-[3/4] overflow-hidden bg-zinc-300">
              <Image src="/images/gym-2.jpg" alt="Natural light through the Fitness Hub windows" fill sizes="(min-width:1024px) 280px, 45vw" className="object-cover grayscale contrast-110" />
              <figcaption className="absolute bottom-0 left-7 bg-obsidian px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
                Natural light
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Equipment */}
        <div className="mt-20 border-t border-zinc-300 pt-12 lg:mt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-steel-600">Equipment preview</p>
              <h3 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-[-0.025em] sm:text-5xl">State-of-the-art equipment</h3>
            </div>
            <p className="max-w-sm text-sm text-zinc-500">A look at the machines arriving for opening day. Final floor layout to be announced.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {GEAR.map((g, i) => (
              <Reveal key={g.src} variant="clip" delay={i * 90}>
                <div className="chamfer group relative aspect-[4/5] overflow-hidden bg-white ring-1 ring-inset ring-zinc-200">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 280px, 45vw" className="object-contain p-3 transition-transform duration-500 group-hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

