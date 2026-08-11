"use client";

import { createElement, useRef } from "react";
import type { ElementType } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface RevealTextProps {
  lines: string[];
  as?: ElementType;
  className?: string;
  /** "load" waits for the loader's app:loaded event; "scroll" fires on enter. */
  trigger?: "load" | "scroll";
  /** Stagger, in seconds, between each line. */
  stagger?: number;
  /** Extra delay, in seconds, before the first line moves. */
  delay?: number;
}

/**
 * Renders each line pre-wrapped in an overflow-hidden mask so it can rise
 * into view from below without ever revealing empty space above it —
 * the classic "editorial title reveal" rather than a generic fade.
 */
export default function RevealText({
  lines,
  as: Tag = "div",
  className = "",
  trigger = "scroll",
  stagger = 0.09,
  delay = 0,
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const targets = container.querySelectorAll(".reveal-line");
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 110, opacity: 0 });

      const play = () => {
        gsap.to(targets, {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "cubic-bezier(0.16, 1, 0.3, 1)",
          stagger,
          delay,
        });
      };

      if (trigger === "load") {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReducedMotion) {
          play();
        } else {
          window.addEventListener("app:loaded", play, { once: true });
        }
      } else {
        ScrollTrigger.create({
          trigger: container,
          start: "top 85%",
          once: true,
          onEnter: play,
        });
      }
    }, container);

    return () => ctx.revert();
  }, [lines, trigger, stagger, delay]);

  return createElement(
    Tag,
    { ref: containerRef, className },
    lines.map((line, i) => (
      <span className="reveal-mask" key={`${line}-${i}`}>
        <span className="reveal-line">{line}</span>
      </span>
    ))
  );
}
