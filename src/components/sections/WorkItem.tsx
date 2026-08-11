"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import type { Work } from "@/types";

export default function WorkItem({
  work,
  onOpen,
}: {
  work: Work;
  onOpen: (work: Work) => void;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterMissing, setPosterMissing] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const item = itemRef.current;
    if (!item) return;

    const ctx = gsap.context(() => {
      gsap.set(item, { opacity: 0, y: 40 });
      gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          once: true,
        },
      });
    }, item);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    gsap.to(mediaRef.current, { scale: 1.045, duration: 0.9, ease: "cubic-bezier(0.16, 1, 0.3, 1)" });
    gsap.to(infoRef.current, { yPercent: 0, opacity: 1, duration: 0.5, ease: "cubic-bezier(0.16, 1, 0.3, 1)" });
    if (!videoMissing) {
      videoRef.current?.play().catch(() => setVideoMissing(true));
    }
  };

  const handleLeave = () => {
    gsap.to(mediaRef.current, { scale: 1, duration: 0.9, ease: "cubic-bezier(0.16, 1, 0.3, 1)" });
    gsap.to(infoRef.current, { yPercent: 12, opacity: 0, duration: 0.4, ease: "power2.in" });
    videoRef.current?.pause();
  };

  return (
    <div
      ref={itemRef}
      className="group relative border-b border-line py-10 first:pt-0 last:border-b-0 md:py-14"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        onClick={() => work.video && !videoMissing && onOpen(work)}
        data-cursor="view"
        data-cursor-label={work.video && !videoMissing ? "Watch with sound" : undefined}
        className="grid w-full grid-cols-1 gap-6 text-left md:grid-cols-12 md:items-center md:gap-8"
      >
        <div className="order-2 flex items-baseline gap-4 md:order-1 md:col-span-3">
          <span className="font-mono text-xs text-smoke">{work.index}</span>
          <div>
            <h3 className="font-display text-2xl font-light text-paper md:text-3xl">
              {work.title}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-wide text-smoke">
              {work.category} — {work.year}
            </p>
          </div>
        </div>

        <div className="order-1 overflow-hidden md:order-2 md:col-span-9">
          <div
            ref={mediaRef}
            className={`relative aspect-[16/9] w-full overflow-hidden ${
              work.tone === "ink" ? "bg-ink" : "bg-line"
            }`}
          >
            {!posterMissing && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={work.poster}
                alt={`${work.title} — still frame`}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                onError={() => setPosterMissing(true)}
              />
            )}

            {work.video && !videoMissing && (
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                onError={() => setVideoMissing(true)}
              >
                <source src={work.video} type="video/mp4" />
              </video>
            )}

            {posterMissing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center border border-line">
                <span className="font-display text-4xl font-light text-smoke md:text-6xl">
                  {work.index}
                </span>
                <span className="mt-3 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
                  {work.title}
                </span>
              </div>
            )}

            <div
              ref={infoRef}
              className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/85 px-5 py-4 opacity-0"
              style={{ transform: "translateY(12%)" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest2 text-paper">
                {work.role}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest2 text-paper">
                {work.video && !videoMissing ? "Watch with sound →" : "Preview"}
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
