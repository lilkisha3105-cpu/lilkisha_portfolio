"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";

/**
 * SmoothScroll (see components/layout/SmoothScroll.tsx) stores the active
 * Lenis instance on window so any component — e.g. a "scroll to work"
 * link — can drive it without prop-drilling. This hook just reads it
 * reactively once it exists.
 */
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function useLenis(): Lenis | undefined {
  const [lenis, setLenis] = useState<Lenis | undefined>(
    typeof window !== "undefined" ? window.__lenis : undefined
  );

  useEffect(() => {
    if (lenis) return;
    const id = window.setInterval(() => {
      if (window.__lenis) {
        setLenis(window.__lenis);
        window.clearInterval(id);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [lenis]);

  return lenis;
}
