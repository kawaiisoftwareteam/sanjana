"use client";

import { useEffect, useRef, type ReactNode } from "react";

const COUNT_MS = 1100;

/**
 * Holds the marks inside at zero until they are on screen, then lets them grow once.
 * Numbers marked with data-count count up from zero, starting at their own --d delay.
 * Without JavaScript, or with reduced motion, everything simply shows at full size.
 */
export default function GrowOnView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const counts = [...el.querySelectorAll<HTMLElement>("[data-count]")].flatMap((node) => {
      const text = node.firstChild;
      return text ? [{ text, end: Number(node.dataset.count), delay: parseFloat(getComputedStyle(node).getPropertyValue("--d")) || 0 }] : [];
    });
    const show = (elapsed: number) => {
      for (const { text, end, delay } of counts) {
        const t = Math.min(Math.max((elapsed - delay) / COUNT_MS, 0), 1);
        text.nodeValue = String(Math.round(end * (1 - (1 - t) ** 3)));
      }
    };

    let frame = 0;
    el.dataset.grow = "waiting";
    show(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.grow = "done";
        observer.disconnect();
        if (!counts.length) return;
        const last = COUNT_MS + Math.max(...counts.map((c) => c.delay));
        const start = performance.now();
        const tick = (now: number) => {
          show(now - start);
          if (now - start < last) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0.15 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(Infinity);
      delete el.dataset.grow;
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
