import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "whatsapp" | "waOutline" | "dark";
type Size = "md" | "lg" | "sm";

// Flat, square blocks. On hover a solid fill wipes in from the left.
const base =
  "group relative isolate inline-flex select-none items-center justify-center gap-2 overflow-hidden font-display font-bold uppercase tracking-[0.02em] transition-[color,transform] duration-300 ease-out active:scale-[0.98] " +
  "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-[450ms] before:ease-[cubic-bezier(0.7,0,0.2,1)] hover:before:scale-x-100 focus-visible:before:scale-x-100 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

const sizes: Record<Size, string> = {
  sm: "px-4 py-2.5 text-[0.9rem]",
  md: "px-6 py-3.5 text-[1rem]",
  lg: "px-8 py-[1.1rem] text-[1.08rem]",
};

const variants: Record<Variant, string> = {
  primary: "bg-white text-obsidian before:bg-ember",
  dark: "bg-obsidian text-white before:bg-ember hover:text-obsidian focus-visible:text-obsidian",
  outline: "border border-white/70 text-white before:bg-white hover:text-obsidian focus-visible:text-obsidian",
  waOutline: "border border-white/70 text-white before:bg-wa hover:border-wa hover:text-obsidian focus-visible:text-obsidian",
  whatsapp: "bg-wa text-obsidian before:bg-white",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <span className="inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <span className="inline-flex items-center gap-2">{children}</span>
    </a>
  );
}
