"use client";

import { useEffect, useState } from "react";

/** Types [text] one letter at a time once [active] is true. */
export function useTypewriter(text: string, active: boolean, speed = 55) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      setCount((n) => {
        if (n >= text.length) {
          clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, speed);
    return () => clearInterval(timer);
  }, [active, text, speed]);
  return { shown: text.slice(0, count), done: count >= text.length };
}
