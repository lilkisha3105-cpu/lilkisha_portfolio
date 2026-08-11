"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * A classic academy-leader countdown — 3, 2, 1 — traced by a wiping ring,
 * standing in for a "cinema starting" moment. This is the one place the
 * design spends its animation budget on spectacle; everything after it
 * stays quiet by comparison.
 */
export default function Loader() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const [done, setDone] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const wrap = wrapRef.current;
    const numberEl = numberRef.current;
    const ring = ringRef.current;
    if (!wrap || !numberEl || !ring) return;

    document.body.style.overflow = "hidden";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.set(ring, {
      strokeDasharray: CIRCUMFERENCE,
      strokeDashoffset: CIRCUMFERENCE,
    });

    const finish = () => {
      document.body.style.overflow = "";
      setDone(true);
      window.dispatchEvent(new CustomEvent("app:loaded"));
    };

    if (prefersReducedMotion) {
      finish();
      return;
    }

    const tl = gsap.timeline({ onComplete: finish });
    const counts = [3, 2, 1];

    counts.forEach((count, i) => {
      tl.call(() => {
        numberEl.textContent = String(count);
      });
      tl.fromTo(
        numberEl,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.32, ease: "power2.out" },
        "<"
      );
      tl.to(
        ring,
        {
          strokeDashoffset: CIRCUMFERENCE - (CIRCUMFERENCE / counts.length) * (i + 1),
          duration: 0.62,
          ease: "power1.inOut",
        },
        "<"
      );
      tl.to(numberEl, { opacity: 0, scale: 1.1, duration: 0.22, ease: "power1.in" }, "+=0.1");
    });

    tl.to(
      wrap,
      {
        opacity: 0,
        filter: "blur(14px)",
        scale: 1.04,
        duration: 0.8,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      "+=0.05"
    );

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink"
      role="status"
      aria-label="Loading"
    >
      <div className="relative flex h-28 w-28 items-center justify-center xs:h-32 xs:w-32">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="1"
          />
          <circle
            ref={ringRef}
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
        <span
          ref={numberRef}
          className="font-display text-4xl font-light text-paper"
        >
          3
        </span>
      </div>
      <p className="mt-8 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
        Now Screening
      </p>
    </div>
  );
}
