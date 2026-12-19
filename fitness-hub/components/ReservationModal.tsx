"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { PLANS, SITE, type PlanId } from "@/lib/site";
import { waReserveLink } from "@/lib/whatsapp";
import { Button, ButtonLink } from "./ui/Button";
import { WhatsAppIcon } from "./ui/icons";
import { Logo } from "./Logo";

interface Props {
  open: boolean;
  plan: PlanId;
  onPlanChange: (p: PlanId) => void;
  onClose: () => void;
}

const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

export function ReservationModal({ open, plan, onPlanChange, onClose }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [partner, setPartner] = useState("");
  const [honey, setHoney] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Lock scroll, focus first field, close on Escape, basic focus trap.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const selected = PLANS.find((p) => p.id === plan) ?? PLANS[1];

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!PHONE_RE.test(phone.trim())) next.phone = "Please enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const url = waReserveLink(plan, name.trim(), phone.trim());

    // Save the lead in the background. WhatsApp never waits on it.
    try {
      void fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          plan: selected.waLabel,
          partner: plan === "couples" ? partner.trim() : "",
          company: honey,
          source: "website-presale-modal",
        }),
      }).catch(() => {});
    } catch {
      /* ignore */
    }

    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const waUrl = waReserveLink(plan, name.trim(), phone.trim());

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reserve-title"
        className="metal-frame metal-frame-hot chamfer chamfer-lg max-h-[96vh] w-full max-w-lg overflow-y-auto"
      >
        <div className="metal-inner brushed bg-gunmetal p-6 sm:p-9">
          <div className="mb-6 flex items-start justify-between gap-4">
            <Logo markClass="h-7 w-auto" textClass="text-[0.62rem]" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reservation form"
              className="-m-2 rounded p-2 text-steel-400 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {sent ? (
            <div className="py-2 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-wa" />
              <h2 id="reserve-title" className="mt-4 font-display text-4xl font-extrabold uppercase tracking-[-0.025em]">
                Almost there
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-steel-300">
                WhatsApp should have opened with your <strong className="text-white">{selected.waLabel}</strong> reservation
                message. Press send to confirm your spot with our team.
              </p>
              <ButtonLink href={waUrl} target="_blank" rel="noopener noreferrer" variant="whatsapp" size="lg" className="mt-6 w-full">
                <WhatsAppIcon className="h-5 w-5" /> Open WhatsApp
              </ButtonLink>
              <button type="button" onClick={onClose} className="mt-4 text-sm text-steel-400 underline-offset-4 hover:text-white hover:underline">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="eyebrow text-steel-400">Founding Member Presale</p>
              <h2 id="reserve-title" className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-[-0.025em] sm:text-5xl">
                Claim your <span className="text-ember-400">spot</span>
              </h2>
              <p className="mt-3 text-sm text-steel-400">Spots are limited. Choose your plan and we&apos;ll confirm on WhatsApp.</p>

              <fieldset className="mt-6">
                <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-steel-400">Membership</legend>
                <div className="grid grid-cols-3 gap-2">
                  {PLANS.map((p) => {
                    const active = p.id === plan;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onPlanChange(p.id)}
                        className={`chamfer chamfer-sm px-2 py-3 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                          active ? "bg-white text-obsidian" : "bg-steel-700 text-steel-300 hover:bg-steel-600 hover:text-white"
                        }`}
                      >
                        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.06em] opacity-80">{p.name}</span>
                        <span className="block font-display text-xl font-extrabold leading-tight">{p.price}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-5 space-y-4">
                <Field label="Full name" error={errors.name}>
                  <input
                    ref={firstFieldRef}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Your name"
                    className="input"
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Phone / WhatsApp number" error={errors.phone}>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="e.g. 012 345 6789"
                    className="input"
                    aria-invalid={!!errors.phone}
                  />
                </Field>
                {plan === "couples" && (
                  <Field label="Partner's name (optional)">
                    <input value={partner} onChange={(e) => setPartner(e.target.value)} placeholder="Partner's name" className="input" />
                  </Field>
                )}
                {/* Honeypot: hidden from people, bots fill it in */}
                <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Company
                    <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
                  </label>
                </div>
              </div>

              <Button type="submit" variant="whatsapp" size="lg" className="mt-6 w-full">
                <WhatsAppIcon className="h-5 w-5" /> Reserve via WhatsApp
              </Button>
              <p className="mt-4 text-center text-[0.72rem] leading-relaxed text-steel-400">
                We&apos;ll use your details only to contact you about your Fitness Hub reservation. You can also message us directly on{" "}
                {SITE.phoneDisplay}.
              </p>
            </form>
          )}
        </div>
      </div>
      <style>{`
        .input{width:100%;background:#09090b;border:1px solid #3f3f46;color:#fff;padding:.8rem .9rem;font-size:1rem;outline:none;transition:border-color .15s, box-shadow .15s}
        .input::placeholder{color:#71717a}
        .input:focus{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.12)}
        .input[aria-invalid="true"]{border-color:#f87171}
      `}</style>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-steel-400">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-xs text-red-400">
          {error}
        </span>
      )}
    </label>
  );
}
