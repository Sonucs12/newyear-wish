"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls [onProgress] (0 to 1) while the element crosses the screen.
 * It never sets React state, so scrolling does not re-render anything.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onProgress: (value: number) => void) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (!node) return;
      const box = node.getBoundingClientRect();
      const view = window.innerHeight;
      const value = (view * 0.75 - box.top) / (box.height + view * 0.1);
      onProgress(Math.min(1, Math.max(0, value)));
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, [ref, onProgress]);
}
