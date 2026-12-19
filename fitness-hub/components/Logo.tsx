import { FH_PATH, FH_VIEWBOX } from "@/lib/logo-path";

export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg viewBox={FH_VIEWBOX} className={className} role="img" aria-label="Fitness Hub FH monogram" fill="currentColor">
      <path d={FH_PATH} fillRule="evenodd" />
    </svg>
  );
}

interface LogoProps {
  /** Tailwind classes for the mark height, e.g. "h-9" */
  markClass?: string;
  textClass?: string;
  className?: string;
  stacked?: boolean;
}

export function Logo({ markClass = "h-9 w-auto", textClass = "text-[0.8rem]", className = "", stacked = false }: LogoProps) {
  return (
    <span className={`inline-flex ${stacked ? "flex-col items-center gap-2" : "items-center gap-3"} ${className}`}>
      <LogoMark className={markClass} />
      <span className={`font-wide font-semibold uppercase tracking-[0.1em] leading-none ${textClass}`}>Fitness Hub</span>
    </span>
  );
}
