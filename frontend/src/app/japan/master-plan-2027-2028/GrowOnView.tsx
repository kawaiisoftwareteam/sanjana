"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Holds the marks inside at zero until the chart is on screen. Without JavaScript they simply show at full size. */
export default function GrowOnView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.grow = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.grow = "done";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0.15 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.grow;
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
