"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import RevealText from "@/components/ui/RevealText";
import { EXPERIENCE, SITE, SKILLS } from "@/lib/data";

export default function About() {
  const rowsRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const container = rowsRef.current;
    if (!container) return;
    const rows = container.querySelectorAll("[data-row]");
    if (!rows.length) return;

    const ctx = gsap.context(() => {
      gsap.set(rows, { opacity: 0, y: 24 });
      gsap.to(rows, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      aria-label="About"
      className="border-t border-line px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto grid max-w-content grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <RevealText
            as="span"
            lines={["About"]}
            className="font-mono text-xs uppercase tracking-widest2 text-smoke"
          />
        </div>

        <div className="md:col-span-8" ref={rowsRef}>
          <p
            data-row
            className="font-display text-2xl font-light leading-snug text-paper md:text-4xl"
          >
            {SITE.tagline}
          </p>

          <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2">
            <div data-row>
              <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-smoke">
                Software
              </h3>
              <ul className="mt-5 space-y-3">
                {SKILLS.map((group) => (
                  <li key={group.label} className="flex flex-col gap-1 border-b border-line pb-3">
                    <span className="text-xs uppercase tracking-wide text-smoke">
                      {group.label}
                    </span>
                    <span className="font-display text-lg font-light text-paper">
                      {group.items.join(" · ")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-row>
              <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-smoke">
                Experience
              </h3>
              <ul className="mt-5 space-y-4">
                {EXPERIENCE.map((entry) => (
                  <li
                    key={`${entry.org}-${entry.period}`}
                    className="flex flex-col gap-0.5 border-b border-line pb-3"
                  >
                    <span className="font-display text-lg font-light text-paper">
                      {entry.role}
                    </span>
                    <span className="text-xs text-smoke">
                      {entry.org} — {entry.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
