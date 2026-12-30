"use client";

import { useEffect, useRef, type ReactNode } from "react";

const FLIGHT_MS = 8000;
/** Rest at the sun before the next lap begins. */
const REST_MS = 1800;
const LAP_MS = FLIGHT_MS + REST_MS;
/** The plane parks this far before the centre of the sun. */
const PARKING_PX = 108;

type Point = { x: number; y: number };

/** Straight along a row, a rounded U-turn at the row's outer edge, or an S-curve on the mobile column. */
function segment(a: Point, b: Point, width: number, stacked: boolean) {
  if (stacked) {
    const mid = (a.y + b.y) / 2;
    return ` C${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`;
  }
  if (Math.abs(a.y - b.y) < 4) return ` L${b.x} ${b.y}`;
  const right = a.x > width / 2;
  const edge = right ? width - 12 : 12;
  const r = right ? 44 : -44;
  return ` L${edge - r} ${a.y} Q${edge} ${a.y} ${edge} ${a.y + 44} L${edge} ${b.y - 44} Q${edge} ${b.y} ${edge - r} ${b.y} L${b.x} ${b.y}`;
}

/**
 * Draws the road through every [data-stop] and flies the plane along it, lap after lap.
 * Measured from the real layout, so it follows any width or language. Paused off screen.
 */
export default function FlowMotion({ className, plane, children }: { className: string; plane: ReactNode; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLSpanElement>(null);
  const roadRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const planeEl = planeRef.current;
    const road = roadRef.current;
    if (!root || !planeEl || !road || !("IntersectionObserver" in window)) return;

    const paths = Array.from(road.querySelectorAll("path"));
    const travelled = paths[1];
    const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"));
    const anchors = stops.map((stop) => stop.querySelector<HTMLElement>("[data-anchor]")!);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lap: Animation[] = [];
    let onScreen = false;

    const build = () => {
      const time = lap[0]?.currentTime ?? 0;
      lap.forEach((animation) => animation.cancel());
      lap = [];

      const box = root.getBoundingClientRect();
      const points = anchors.map((anchor) => {
        const r = anchor.getBoundingClientRect();
        return { x: Math.round(r.left + r.width / 2 - box.left), y: Math.round(r.top + r.height / 2 - box.top) };
      });
      const stacked = points[1].y - points[0].y > 4;
      let d = `M${points[0].x} ${points[0].y}`;
      const lengths = points.map((point, i) => {
        if (i > 0) d += segment(points[i - 1], point, box.width, stacked);
        travelled.setAttribute("d", d);
        return travelled.getTotalLength();
      });
      const total = lengths[lengths.length - 1];
      const landing = total - PARKING_PX;
      paths.forEach((path) => path.setAttribute("d", d));
      planeEl.style.offsetPath = `path("${d}")`;
      planeEl.style.offsetDistance = `${landing}px`;
      if (reduced) return;

      // Share of the lap at which the plane is `px` along the road
      const at = (px: number) => ((px / total) * FLIGHT_MS) / LAP_MS;
      const FADE = 0.95;
      const loop = (el: Element, frames: Keyframe[]) => {
        const animation = el.animate(frames, { duration: LAP_MS, iterations: Infinity });
        animation.currentTime = time;
        if (!onScreen) animation.pause();
        lap.push(animation);
      };

      loop(planeEl, [
        { offset: 0, offsetDistance: "0px", opacity: 0 },
        { offset: 0.02, offsetDistance: `${(0.02 / at(total)) * total}px`, opacity: 1 },
        { offset: at(landing), offsetDistance: `${landing}px`, opacity: 1 },
        { offset: FADE, offsetDistance: `${landing}px`, opacity: 1 },
        { offset: 1, offsetDistance: `${landing}px`, opacity: 0 },
      ]);

      travelled.style.strokeDasharray = `${total}`;
      loop(travelled, [
        { offset: 0, strokeDashoffset: total, opacity: 1 },
        { offset: at(total), strokeDashoffset: 0, opacity: 1 },
        { offset: FADE, strokeDashoffset: 0, opacity: 1 },
        { offset: 1, strokeDashoffset: 0, opacity: 0 },
      ]);

      // Each number turns red and hops as the plane passes; the last anchor is the sun
      const waiting = { backgroundColor: "#fff", color: "#173b63", transform: "scale(1)" };
      const passed = { backgroundColor: "#c1262e", color: "#fff", transform: "scale(1)" };
      anchors.slice(0, -1).forEach((anchor, i) => {
        const t = at(lengths[i]);
        loop(anchor, [
          { offset: 0, ...waiting },
          { offset: t, ...waiting },
          { offset: t + 0.02, ...passed, transform: "scale(1.35)", easing: "ease-in-out" },
          { offset: t + 0.055, ...passed },
          { offset: FADE, ...passed },
          { offset: 1, ...waiting },
        ]);
      });
    };

    root.setAttribute("data-armed", "");
    root.setAttribute("data-paused", "");
    // Fires once on observe, which does the first build
    const resize = new ResizeObserver(build);
    resize.observe(root);

    const view = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        root.toggleAttribute("data-paused", !onScreen);
        lap.forEach((animation) => (onScreen ? animation.play() : animation.pause()));
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    view.observe(root);

    const tickets = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) entry.target.setAttribute("data-shown", "");
    });
    root.querySelectorAll("[data-ticket]").forEach((ticket) => tickets.observe(ticket));

    return () => {
      resize.disconnect();
      view.disconnect();
      tickets.disconnect();
      lap.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div ref={rootRef} className={className}>
      <svg ref={roadRef} aria-hidden="true">
        <path />
        <path />
        <path />
      </svg>
      {children}
      <span ref={planeRef} aria-hidden="true" data-plane="">
        {plane}
      </span>
    </div>
  );
}
