"use client";

import { useEffect, useRef, type ReactNode, type ElementType } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  /** "fade" slides up; "clip" wipes an image block into view */
  variant?: "fade" | "clip";
}

/** Fade + slide-up on scroll. Pure CSS transition, toggled by IntersectionObserver. */
export function Reveal({ children, delay = 0, as: Tag = "div", className = "", variant = "fade" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (variant === "clip") {
    // Observe an unclipped host: a fully clipped element never counts as "in view".
    return (
      <Tag ref={ref} className="reveal-clip-host" style={{ ["--reveal-delay" as string]: `${delay}ms` }}>
        <div className={`reveal-clip ${className}`}>{children}</div>
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ["--reveal-delay" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
