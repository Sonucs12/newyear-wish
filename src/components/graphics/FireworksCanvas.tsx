"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { Fireworks } from "@/lib/fireworks";

export type FireworksHandle = {
  burst: (x?: number, y?: number, count?: number) => void;
  show: (times?: number) => void;
};

/** A full-screen layer of fireworks that never blocks taps. Control it through the ref. */
export function FireworksCanvas({ ref }: { ref: Ref<FireworksHandle> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Fireworks | null>(null);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const fireworks = new Fireworks(node);
    engine.current = fireworks;
    fireworks.resize();
    const onResize = () => fireworks.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      fireworks.destroy();
      engine.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    burst: (x, y, count) => engine.current?.burst(x, y, count),
    show: (times) => engine.current?.show(times),
  }), []);

  return <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-50 h-full w-full" aria-hidden />;
}
