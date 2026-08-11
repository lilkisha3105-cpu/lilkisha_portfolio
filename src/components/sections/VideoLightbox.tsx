"use client";

import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import { gsap } from "@/lib/gsap";
import type { Work } from "@/types";

interface VideoLightboxProps {
  work: Work | null;
  onClose: () => void;
}

/**
 * Full-screen player opened by clicking a work item. Unlike the hover
 * preview (which must stay muted to satisfy browser autoplay policy),
 * this plays WITH sound — it's only ever triggered by a deliberate user
 * click, so browsers allow audio here.
 */
export default function VideoLightbox({ work, onClose }: VideoLightboxProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!work) return;

    document.body.style.overflow = "hidden";
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" }
    );
    videoRef.current?.play().catch(() => {
      /* autoplay-with-sound can still be blocked by some browsers until
         the user interacts with the page at all; controls remain visible
         so they can hit play manually. */
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [work, onClose]);

  if (!work || !work.video) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/95 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} — full preview`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        data-cursor-label="Close"
        className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-line text-paper transition-colors hover:border-paper md:right-12 md:top-8"
      >
        <FiX className="h-5 w-5" />
      </button>

      <div className="w-full max-w-5xl">
        <video
          ref={videoRef}
          controls
          playsInline
          className="w-full max-h-[80vh] bg-ink"
        >
          <source src={work.video} type="video/mp4" />
        </video>
        <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest2 text-smoke">
          <span>{work.title} — {work.category}</span>
          <span>{work.role}</span>
        </div>
      </div>
    </div>
  );
}
