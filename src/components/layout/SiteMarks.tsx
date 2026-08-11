"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { SITE } from "@/lib/data";

/**
 * Two small fixed marks — initials top-left, role top-right — standing in
 * for a navbar this single-page site doesn't need. mix-blend-difference
 * keeps them legible over both the black hero and any lighter media.
 */
export default function SiteMarks() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const play = () => {
      gsap.to(wrap, { opacity: 1, duration: 1, delay: 1.2, ease: "power1.out" });
    };

    if (prefersReducedMotion) {
      play();
    } else {
      window.addEventListener("app:loaded", play, { once: true });
    }
    return () => window.removeEventListener("app:loaded", play);
  }, []);

  const initials = SITE.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-[50] mix-blend-difference opacity-0"
    >
      <div className="flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <span className="font-mono text-xs uppercase tracking-widest2 text-paper">
          {initials}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest2 text-paper">
          {SITE.role}
        </span>
      </div>
    </div>
  );
}
