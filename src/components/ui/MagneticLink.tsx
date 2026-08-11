"use client";

import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { gsap } from "@/lib/gsap";

interface MagneticLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  external?: boolean;
}

export default function MagneticLink({
  href,
  children,
  className = "",
  cursorLabel,
  external = true,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const bounds = el.getBoundingClientRect();
    const relX = e.clientX - (bounds.left + bounds.width / 2);
    const relY = e.clientY - (bounds.top + bounds.height / 2);
    gsap.to(el, {
      x: relX * 0.25,
      y: relY * 0.5,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="link"
      data-cursor-label={cursorLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
