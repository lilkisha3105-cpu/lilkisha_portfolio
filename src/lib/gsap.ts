"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Plugins are registered once, client-side only. Next.js may evaluate this
// module during server rendering for type purposes, so guard on `window`.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // A slightly slower, more deliberate default eases with the editorial,
  // unhurried tone of the site rather than GSAP's default "power1".
  gsap.defaults({
    ease: "cubic-bezier(0.16, 1, 0.3, 1)",
    duration: 1,
  });
}

export { gsap, ScrollTrigger };
