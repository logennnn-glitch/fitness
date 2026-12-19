import { Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { WA_GENERAL } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./ui/icons";
import { FooterReserve } from "./FooterReserve";

const QUICK = [
  { href: "#why", label: "Why Fitness Hub" },
  { href: "#workouts", label: "Workouts" },
  { href: "#pricing", label: "Presale Pricing" },
  { href: "#community", label: "Community" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="bg-obsidian">
      {/* Lead capture banner */}
      <div className="border-y border-steel-700 bg-gradient-to-b from-carbon to-obsidian brushed">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr] lg:px-8 lg:py-20">
          <div>
            <p className="eyebrow text-steel-400">Doors open January 2027</p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.025em]">
              Ready to lock in your <span className="text-ember-400">founding spot?</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            <FooterReserve />
            <ButtonLink href={WA_GENERAL} target="_blank" rel="noopener noreferrer" variant="whatsapp" size="lg">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp {SITE.phoneDisplay}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1.3fr] lg:px-8">
        <div>
          <Logo markClass="h-10 w-auto" textClass="text-[0.85rem]" />
          <p className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-steel-300">{SITE.nameLocal}</p>
          <p className="mt-2 font-wide text-[0.6rem] uppercase tracking-[0.06em] text-steel-400">{SITE.secondaryTagline}</p>
        </div>

        <nav aria-label="Footer">
          <h3 className="eyebrow text-steel-400">Quick links</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-display text-lg font-semibold uppercase tracking-[0.06em] text-steel-300 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h3 className="eyebrow text-steel-400">Visit us</h3>
          <ul className="mt-4 space-y-4 text-steel-300">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" />
              <span>
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-white" /> {SITE.hours}
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-white" />
              <a href={`tel:+${SITE.phoneIntl}`} className="transition hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-steel-700">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs uppercase tracking-[0.06em] text-steel-400 sm:px-6 lg:px-8">
          <p>{SITE.copyright}</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
