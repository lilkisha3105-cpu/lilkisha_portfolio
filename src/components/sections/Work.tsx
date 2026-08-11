"use client";

import { useState } from "react";
import RevealText from "@/components/ui/RevealText";
import WorkItem from "@/components/sections/WorkItem";
import VideoLightbox from "@/components/sections/VideoLightbox";
import { WORKS } from "@/lib/data";
import type { Work as WorkType } from "@/types";

export default function Work() {
  const [activeWork, setActiveWork] = useState<WorkType | null>(null);

  return (
    <section
      id="work"
      aria-label="Selected Works"
      className="border-t border-line px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-content">
        <div className="mb-16 flex items-end justify-between gap-6 md:mb-24">
          <RevealText
            as="h2"
            lines={["Selected Works"]}
            className="font-display text-section-fluid font-light leading-none"
          />
          <span className="hidden font-mono text-xs uppercase tracking-widest2 text-smoke md:block">
            {String(WORKS.length).padStart(2, "0")} Projects
          </span>
        </div>

        <div>
          {WORKS.map((work) => (
            <WorkItem key={work.id} work={work} onOpen={setActiveWork} />
          ))}
        </div>
      </div>

      <VideoLightbox work={activeWork} onClose={() => setActiveWork(null)} />
    </section>
  );
}
