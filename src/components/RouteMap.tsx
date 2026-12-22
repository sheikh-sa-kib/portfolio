"use client";

import { useMemo, useState } from "react";
import { MAP_SIZE, end, findRoute, nodes, parks, riverPath, start, streets } from "@/lib/streets";

export default function RouteMap() {
  const [closed, setClosed] = useState<ReadonlySet<number>>(() => new Set());
  const route = useMemo(() => findRoute(closed), [closed]);
  const path = route ? `M${route.junctions.map((n) => nodes[n].join(" ")).join("L")}` : null;

  const toggle = (id: number) =>
    setClosed((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const closeOnRoute = () => {
    if (route) toggle(route.used[Math.floor(route.used.length / 2)]);
  };

  const status = !route
    ? "No way through. Reopen a street."
    : closed.size === 0
      ? "Close any street and the route finds another way."
      : `Rerouted around ${closed.size} closed ${closed.size === 1 ? "street" : "streets"}.`;

  return (
    <div className="flex flex-col bg-[#111114]">
      <svg
        viewBox={`0 60 ${MAP_SIZE} ${MAP_SIZE - 120}`}
        preserveAspectRatio="xMidYMid slice"
        className="block aspect-square w-full sm:aspect-[4/3] lg:aspect-auto lg:h-0 lg:min-h-[36rem] lg:grow"
        role="img"
        aria-label="Street map with a route drawn between two points"
      >
        {parks.map((points) => (
          <polygon key={points} points={points} fill="#18211c" />
        ))}
        <path d={riverPath} fill="none" stroke="#16202b" strokeWidth="58" />

        <g strokeLinecap="round">
          {streets.map(({ id, a, b, major }) => {
            const line = { x1: nodes[a][0], y1: nodes[a][1], x2: nodes[b][0], y2: nodes[b][1] };
            const isClosed = closed.has(id);
            return (
              <g key={id} className="street" onClick={() => toggle(id)}>
                <line
                  {...line}
                  className="street-face"
                  stroke={isClosed ? "#f3eee4" : "#38363a"}
                  strokeWidth={major ? 12 : 6}
                  strokeDasharray={isClosed ? "2 13" : undefined}
                />
                <line {...line} className="street-hit" strokeWidth="24" />
              </g>
            );
          })}
        </g>

        {path && (
          <g key={path} pointerEvents="none">
            <path
              d={path}
              pathLength={1}
              className="route-line"
              fill="none"
              stroke="#ff6b35"
              strokeWidth="9"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <circle r="9" fill="#0c0c0e" stroke="#ff6b35" strokeWidth="5" className="route-marker" style={{ offsetPath: `path("${path}")` }} />
          </g>
        )}
        <g pointerEvents="none" stroke="#ff6b35">
          <circle cx={nodes[start][0]} cy={nodes[start][1]} r="13" fill="#0c0c0e" strokeWidth="7" />
          <circle cx={nodes[end][0]} cy={nodes[end][1]} r="13" fill="#0c0c0e" strokeWidth="13" />
        </g>
      </svg>

      <div className="flex items-center justify-between gap-4 border-t border-line bg-night px-5 py-3 sm:px-8 lg:px-10">
        <p aria-live="polite" className="text-[15px] text-soft">
          {status}
        </p>
        <div className="flex shrink-0 gap-1 text-sm font-medium">
          {closed.size > 0 && (
            <button
              type="button"
              onClick={() => setClosed(new Set())}
              className="min-h-11 rounded-full px-3 text-soft transition-colors hover:text-bone"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={closeOnRoute}
            disabled={!route}
            className="min-h-11 rounded-full bg-signal px-5 text-night transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:bg-soft"
          >
            Close a street
          </button>
        </div>
      </div>
    </div>
  );
}
