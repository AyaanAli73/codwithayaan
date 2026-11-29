"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "up" | "scale" | "fade";
}

/**
 * Lightweight IntersectionObserver reveal wrapper for smooth scroll-triggered
 * editorial entrances. Automatically respects reduced-motion preferences.
 */
export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    // Reveal immediately if already within or above the current viewport (e.g., anchor jump)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    variant === "scale"
      ? "opacity-0 translate-y-6 scale-[0.96]"
      : variant === "fade"
      ? "opacity-0"
      : "opacity-0 translate-y-8";

  const shownTransform = "opacity-100 translate-y-0 scale-100";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        visible ? shownTransform : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}
