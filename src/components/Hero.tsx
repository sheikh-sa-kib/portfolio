"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Tag from "./Tag";
import { links } from "@/lib/content";
import { CAMERA_END, CAMERA_START, createPortraitScene } from "@/lib/portrait-scene";

/** Things Sakib has worked on, placed in the same 3D space as the portrait: x, y, depth. */
const waypoints: [string, number, number, number][] = [
  ["Google Ads", -0.5, 0.26, 0.2],
  ["WhatsApp", 0.52, -0.2, -0.5],
  ["Payments", -0.42, -0.34, -1.2],
  ["Analytics", 0.44, 0.34, -1.8],
  ["YouTube", -0.56, 0.08, -2.5],
  ["Shared inbox", 0.4, -0.36, -3.1],
  ["AI replies", -0.36, 0.38, -3.7],
  ["Cost tracking", 0.46, 0.1, -4.3],
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const closing = useRef<HTMLParagraphElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const section = track.current;
    if (!element || !section) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer: [number, number] = [3, 3];
    const target: [number, number] = [3, 3];
    const look: [number, number] = [0, 0];
    let fly = 0;
    let frame = 0;
    let visible = true;
    let cancelled = false;
    let cleanup = () => {};

    const place = () => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      const camera = CAMERA_START + (CAMERA_END - CAMERA_START) * fly;
      words.current.forEach((word, i) => {
        if (!word) return;
        const [, x, y, z] = waypoints[i];
        const depth = camera - z;
        const scale = 1 / Math.max(depth, 0.2);
        const opacity = clamp(fly * 9 - 0.7) * clamp((2.7 - depth) / 0.9) * clamp((depth - 0.28) / 0.35);
        word.style.opacity = String(opacity);
        word.style.transform = `translate(-50%, -50%) translate(${x * width * 0.62 * scale}px, ${-y * height * 0.75 * scale}px) scale(${scale})`;
      });
      if (intro.current) {
        const opacity = 1 - clamp(fly * 8);
        intro.current.style.opacity = String(opacity);
        intro.current.style.visibility = opacity === 0 ? "hidden" : "visible";
      }
      if (closing.current) {
        const shown = clamp((fly - 0.84) * 9);
        closing.current.style.opacity = String(shown);
        closing.current.style.transform = `scale(${0.86 + shown * 0.14})`;
      }
    };

    createPortraitScene(element, "/images/portrait-data.png", still)
      .then((scene) => {
        if (cancelled) return;
        const began = performance.now();

        const tick = (now: number) => {
          const box = section.getBoundingClientRect();
          const distance = box.height - window.innerHeight;
          const goal = still || distance <= 0 ? 0 : clamp(-box.top / distance);
          fly += (goal - fly) * 0.12;
          if (Math.abs(goal - fly) < 0.0004) fly = goal;
          pointer[0] += (target[0] - pointer[0]) * 0.1;
          pointer[1] += (target[1] - pointer[1]) * 0.1;
          if (target[0] !== 3) {
            look[0] += (target[0] - look[0]) * 0.05;
            look[1] += (target[1] - look[1]) * 0.05;
          }
          scene.draw((now - began) / 1000, { fly, pointer, look });
          if (!still) {
            place();
            if (visible) frame = requestAnimationFrame(tick);
          }
        };

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const height = window.innerHeight;
          const next: [number, number] = [(event.clientX - window.innerWidth / 2) / (height / 2), 1 - event.clientY / (height / 2)];
          if (target[0] === 3) [pointer[0], pointer[1]] = next;
          [target[0], target[1]] = next;
        };

        const onResize = () => {
          scene.resize();
          if (still) tick(performance.now());
        };

        const observer = new IntersectionObserver(([entry]) => {
          const was = visible;
          visible = entry.isIntersecting;
          if (visible && !was && !still) frame = requestAnimationFrame(tick);
        });

        const sizes = new ResizeObserver(onResize);
        observer.observe(section);
        sizes.observe(element);
        if (!still) window.addEventListener("pointermove", onMove, { passive: true });
        frame = requestAnimationFrame(tick);

        cleanup = () => {
          observer.disconnect();
          sizes.disconnect();
          window.removeEventListener("pointermove", onMove);
        };
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      cleanup();
    };
  }, []);

  return (
    <section ref={track} className={`relative ${failed ? "" : "motion-safe:h-[420svh]"}`}>
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden">
        {failed ? (
          <Image
            src="/images/shahriar-sakib.webp"
            alt=""
            width={880}
            height={1140}
            className="absolute inset-x-0 top-16 mx-auto h-[80%] w-auto rounded-3xl object-contain"
          />
        ) : (
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        )}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          {waypoints.map(([label], i) => (
            <span
              key={label}
              ref={(node) => {
                words.current[i] = node;
              }}
              className="display absolute top-1/2 left-1/2 text-[clamp(1.75rem,4.6vw,4.5rem)] whitespace-nowrap opacity-0 will-change-transform"
            >
              {label}
            </span>
          ))}
        </div>

        <p
          ref={closing}
          className="display display-xl normal-case pointer-events-none absolute inset-0 m-auto h-fit max-w-[15ch] px-5 text-center text-balance opacity-0 motion-reduce:hidden"
        >
          I build the parts that connect
        </p>

        <div ref={intro} className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night via-night/80 to-transparent pt-32">
          <div className="shell pb-6 md:pb-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[40ch] text-base leading-relaxed text-bone md:text-lg md:leading-relaxed">
                Software engineer at PlanPost AI in Dhaka. I build ads, analytics, messaging and payment features, from
                database to screen.
              </p>
              <div className="flex gap-3">
                <a
                  href="#experience"
                  className="flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 font-medium text-night transition-colors hover:bg-bone"
                >
                  See my work <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href={links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-bone/35 bg-night/60 px-6 py-3.5 font-medium transition-colors hover:border-bone"
                >
                  View CV <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
            <h1 className="display mt-6 text-[min(7.1vw,7.4rem)] leading-[0.9] text-nowrap! uppercase md:mt-8">
              <Tag>Shahriar Sakib</Tag>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
