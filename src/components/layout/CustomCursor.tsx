"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

const CURSOR_COLOR = "139, 0, 93";
const CORE_SIZE = 14;
const GLOW_SIZE = 96;
const GLOW_BLUR = 34;
const FOLLOW_DURATION = 0.18;
const HOVER_SCALE = 1.5;

const OPACITY = {
  idle: 0.7,
  moving: 0.85,
  hover: 1,
  glowIdle: 0.22,
  glowMoving: 0.3,
  glowHover: 0.38,
};

const IDLE_DELAY_MS = 140;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFinePointer);
    if (!isFinePointer) return;

    const dot = dotRef.current;
    const glow = glowRef.current;
    const label = labelRef.current;
    if (!dot || !glow || !label) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const followDuration = prefersReducedMotion ? 0.05 : FOLLOW_DURATION;

    const quickDotX = gsap.quickTo(dot, "x", { duration: followDuration, ease: "power3.out" });
    const quickDotY = gsap.quickTo(dot, "y", { duration: followDuration, ease: "power3.out" });
    const quickGlowX = gsap.quickTo(glow, "x", { duration: followDuration * 1.4, ease: "power3.out" });
    const quickGlowY = gsap.quickTo(glow, "y", { duration: followDuration * 1.4, ease: "power3.out" });
    const quickLabelX = gsap.quickTo(label, "x", { duration: followDuration, ease: "power3.out" });
    const quickLabelY = gsap.quickTo(label, "y", { duration: followDuration, ease: "power3.out" });

    let idleTimer: number | undefined;
    let isHovering = false;

    gsap.set([dot, glow], { xPercent: -50, yPercent: -50 });
    gsap.set(label, { xPercent: -50 });
    gsap.set([dot, glow, label], { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const onFirstMove = (e: MouseEvent) => {
      gsap.set([dot, glow, label], { x: e.clientX, y: e.clientY });
      window.removeEventListener("mousemove", onFirstMove);
    };
    window.addEventListener("mousemove", onFirstMove, { once: true });

    const setIntensity = (state: "idle" | "moving" | "hover") => {
      const dotOpacity = state === "hover" ? OPACITY.hover : state === "moving" ? OPACITY.moving : OPACITY.idle;
      const glowOpacity = state === "hover" ? OPACITY.glowHover : state === "moving" ? OPACITY.glowMoving : OPACITY.glowIdle;
      gsap.to(dot, { opacity: dotOpacity, duration: 0.35, ease: "power2.out" });
      gsap.to(glow, { opacity: glowOpacity, duration: 0.35, ease: "power2.out" });
    };

    const onMove = (e: MouseEvent) => {
      quickDotX(e.clientX);
      quickDotY(e.clientY);
      quickGlowX(e.clientX);
      quickGlowY(e.clientY);
      quickLabelX(e.clientX);
      quickLabelY(e.clientY);

      if (!isHovering) setIntensity("moving");
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (!isHovering) setIntensity("idle");
      }, IDLE_DELAY_MS);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, [class*="cursor-pointer"], [data-cursor]');
      if (!interactive) return;

      isHovering = true;
      const labelText = interactive.getAttribute("data-cursor-label");

      gsap.to([dot, glow], { scale: HOVER_SCALE, duration: 0.4, ease: "power2.out" });
      setIntensity("hover");

      if (labelText) {
        label.textContent = labelText;
        gsap.to(label, { opacity: 1, duration: 0.3, delay: 0.05 });
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, [class*="cursor-pointer"], [data-cursor]');
      if (!interactive) return;
      const related = e.relatedTarget as HTMLElement | null;
      if (related && interactive.contains(related)) return;

      isHovering = false;
      gsap.to([dot, glow], { scale: 1, duration: 0.4, ease: "power2.out" });
      setIntensity("moving");
      gsap.to(label, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      window.clearTimeout(idleTimer);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      <div
        ref={glowRef}
        className="fixed left-0 top-0 rounded-full"
        style={{
          width: GLOW_SIZE,
          height: GLOW_SIZE,
          background: `radial-gradient(circle, rgba(${CURSOR_COLOR}, 0.9) 0%, rgba(${CURSOR_COLOR}, 0) 70%)`,
          filter: `blur(${GLOW_BLUR}px)`,
          mixBlendMode: "screen",
          opacity: OPACITY.glowIdle,
          willChange: "transform, opacity",
        }}
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 rounded-full"
        style={{
          width: CORE_SIZE,
          height: CORE_SIZE,
          background: `rgb(${CURSOR_COLOR})`,
          boxShadow: `0 0 12px 2px rgba(${CURSOR_COLOR}, 0.55), 0 0 24px 6px rgba(${CURSOR_COLOR}, 0.25)`,
          mixBlendMode: "screen",
          opacity: OPACITY.idle,
          willChange: "transform, opacity",
        }}
      />
      <span
        ref={labelRef}
        className="fixed left-0 top-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest2 text-paper opacity-0"
        style={{ marginTop: 20 }}
      />
    </div>
  );
}
