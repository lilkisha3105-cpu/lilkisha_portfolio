"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import RevealText from "@/components/ui/RevealText";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { SITE } from "@/lib/data";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [first, last] = SITE.name.split(" ");

  useIsomorphicLayoutEffect(() => {
    const role = roleRef.current;
    const frame = frameRef.current;
    if (!role || !frame) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.set(role, { opacity: 0, y: 14 });
      gsap.set(frame, { opacity: 0 });

      const play = () => {
        const tl = gsap.timeline({ delay: 0.9 });
        tl.to(role, { opacity: 1, y: 0, duration: 0.9, ease: "cubic-bezier(0.16, 1, 0.3, 1)" });
        tl.to(frame, { opacity: 1, duration: 1.2 }, "<");
      };

      if (prefersReducedMotion) {
        play();
      } else {
        window.addEventListener("app:loaded", play, { once: true });
      }
    }, sectionRef);

    // Gentle parallax: hero copy drifts up a little slower than the page
    // scrolls, giving the section depth without moving anything sideways.
    if (!prefersReducedMotion) {
      gsap.to(frameRef.current, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-6 pb-10 pt-28 md:px-12 md:pt-32"
      aria-label="Introduction"
    >
      <div ref={frameRef} className="flex-1 flex flex-col justify-center">
        <RevealText
          as="h1"
          trigger="load"
          delay={0.05}
          stagger={0.12}
          lines={[first ?? SITE.name, last ?? ""]}
          className="font-display text-hero-fluid font-light leading-[0.92] tracking-tight"
        />
        <p
          ref={roleRef}
          className="mt-8 font-mono text-xs uppercase tracking-widest2 text-smoke md:text-sm"
        >
          {SITE.role}
        </p>
      </div>

      <div className="flex items-end justify-between gap-6 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
        <span className="max-w-[220px] leading-relaxed">{SITE.location}</span>
        <span>Reel 2024 — 2026</span>
      </div>

      <ScrollIndicator />
    </section>
  );
}
