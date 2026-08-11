"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * useLayoutEffect fires synchronously before paint, which is what GSAP
 * wants for measuring / setting initial styles without a flash of
 * unstyled content — but it warns on the server. This swaps to a plain
 * useEffect during SSR and back to useLayoutEffect in the browser.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
