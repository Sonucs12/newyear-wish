"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

/** Fades its children up when they scroll into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.15);
  return (
    <div
      ref={ref}
      className={className}
      style={seen ? { animation: `rise-in 0.9s ${delay}ms both cubic-bezier(0.2, 0.7, 0.2, 1)` } : { opacity: 0 }}
    >
      {children}
    </div>
  );
}
