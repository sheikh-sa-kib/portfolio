"use client";

import { useEffect, useRef } from "react";

/**
 * Draws the branch line as the visitor scrolls, in both directions.
 * Every [data-rail] inside fills to a point in the viewport, and each
 * [data-node] on it lights up once the line gets there.
 */
export default function Timeline({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rails = [...element.querySelectorAll<HTMLElement>("[data-rail]")].map((rail) => ({
      rail,
      nodes: [...rail.querySelectorAll<HTMLElement>("[data-node]")],
      drawn: 0,
    }));
    let frame = 0;

    const tick = () => {
      frame = 0;
      let moving = false;
      const reach = window.innerHeight * 0.62;
      const boxes = rails.map(({ rail }) => rail.getBoundingClientRect());
      const nodeTops = rails.map(({ nodes }) => nodes.map((node) => node.getBoundingClientRect().top));

      rails.forEach((item, i) => {
        const { top, height } = boxes[i];
        const goal = Math.min(height, Math.max(0, reach - top));
        item.drawn += (goal - item.drawn) * 0.16;
        if (Math.abs(goal - item.drawn) < 0.5) item.drawn = goal;
        else moving = true;
        item.rail.style.setProperty("--drawn", String(height ? item.drawn / height : 0));
        item.nodes.forEach((node, n) => node.toggleAttribute("data-waiting", nodeTops[i][n] - top > item.drawn));
      });
      if (moving) request();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
