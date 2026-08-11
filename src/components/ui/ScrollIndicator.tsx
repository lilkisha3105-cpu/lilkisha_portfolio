"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export default function ScrollIndicator() {
  const lineRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const line = lineRef.current;
    const wrap = wrapRef.current;
    if (!line || !wrap) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const play = () => {
      gsap.fromTo(
        wrap,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1.6, ease: "power1.out" }
      );
      if (prefersReducedMotion) return;
      gsap.to(line, {
        scaleY: 0.2,
        transformOrigin: "top",
        repeat: -1,
        yoyo: true,
        duration: 1.1,
        ease: "power1.inOut",
        delay: 1.8,
      });
    };

    window.addEventListener("app:loaded", play, { once: true });
    return () => window.removeEventListener("app:loaded", play);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 opacity-0"
    >
      <span className="font-mono text-[10px] uppercase tracking-widest2 text-smoke">
        Scroll
      </span>
      <span className="block h-10 w-px bg-smoke/60">
        <span ref={lineRef} className="block h-full w-px bg-paper" />
      </span>
    </div>
  );
}
