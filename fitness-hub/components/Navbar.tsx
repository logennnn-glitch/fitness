"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button, ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./ui/icons";
import { useReservation } from "./ReservationProvider";
import { WA_GENERAL } from "@/lib/whatsapp";

const LINKS = [
  { href: "#why", label: "Why Fitness Hub" },
  { href: "#workouts", label: "Workouts" },
  { href: "#pricing", label: "Presale Pricing" },
  { href: "#community", label: "Community" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<string>("");
  const progressRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(68);
  const { open } = useReservation();

  // Condensed state + scroll progress line (one rAF per frame, transform only)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the link for the section in view
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = LINKS.map((l) => document.querySelector<HTMLElement>(l.href)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    if (menu) document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <>
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || menu
          ? "border-white/10 bg-obsidian/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          : "border-transparent bg-obsidian/30 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-[60px]" : "h-[68px]"
        }`}
      >
        <a href="#top" aria-label="Fitness Hub home" className="shrink-0" onClick={() => setMenu(false)}>
          <Logo markClass="h-8 w-auto" textClass="text-[0.7rem] sm:text-[0.78rem]" />
        </a>

        <ul className="hidden items-center gap-7 xl:flex">
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-2 font-display text-[1.02rem] font-semibold uppercase tracking-[0.06em] transition-colors hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:bg-ember after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember ${
                    isActive ? "text-white after:scale-x-100" : "text-steel-300 after:scale-x-0"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <ButtonLink href={WA_GENERAL} target="_blank" rel="noopener noreferrer" variant="waOutline" size="sm" className="hidden md:inline-flex">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
          </ButtonLink>
          <Button size="sm" onClick={() => open()} className="hidden sm:inline-flex">
            Claim Presale Spot
          </Button>
          <button
            type="button"
            className="-mr-2 rounded p-2 text-white transition hover:text-ember-300 xl:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => {
              if (headerRef.current) setMenuTop(Math.max(0, headerRef.current.getBoundingClientRect().bottom));
              setMenu((m) => !m);
            }}
          >
            <span className="relative block h-6 w-6">
              <Menu className={`absolute inset-0 h-6 w-6 transition duration-300 ${menu ? "rotate-90 scale-50 opacity-0" : ""}`} />
              <X className={`absolute inset-0 h-6 w-6 transition duration-300 ${menu ? "" : "-rotate-90 scale-50 opacity-0"}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Scroll progress */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <div ref={progressRef} className="h-full w-full origin-left bg-gradient-to-r from-ember/40 via-ember to-ember-300" style={{ transform: "scaleX(0)" }} />
      </div>

    </header>
      {/* Mobile menu: always mounted so it can animate in and out */}
      <div
        id="mobile-menu"
        inert={!menu}
        style={{ top: menuTop }}
        className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-obsidian/95 px-5 pb-10 pt-4 backdrop-blur-xl transition-[opacity,transform] duration-300 ease-out xl:hidden ${menu ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}
      >
        <ul className="divide-y divide-white/10">
          {LINKS.map((l, i) => (
            <li
              key={l.href}
              className={`transition-[opacity,transform] duration-500 ease-out ${menu ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              style={{ transitionDelay: menu ? `${80 + i * 55}ms` : "0ms" }}
            >
              <a
                href={l.href}
                onClick={() => setMenu(false)}
                className={`flex items-center justify-between py-4 font-display text-3xl font-bold uppercase tracking-wide ${
                  active === l.href ? "text-ember-300" : "text-white"
                }`}
              >
                {l.label}
                <span aria-hidden className={`h-1.5 w-1.5 rotate-45 bg-ember transition-opacity ${active === l.href ? "opacity-100" : "opacity-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <div
          className={`mt-8 grid gap-3 transition-[opacity,transform] duration-500 ease-out ${menu ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
          style={{ transitionDelay: menu ? "380ms" : "0ms" }}
        >
          <Button
            size="lg"
           
            onClick={() => {
              setMenu(false);
              open();
            }}
          >
            Claim Presale Spot
          </Button>
          <ButtonLink href={WA_GENERAL} target="_blank" rel="noopener noreferrer" variant="waOutline" size="lg">
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
