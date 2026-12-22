import { readFileSync } from "node:fs";
import { join } from "node:path";
import CodeWindow from "./CodeWindow";
import RouteMap from "./RouteMap";
import { thesisResults } from "@/lib/content";

/** The search loop, read from the file that runs the map, so the code shown is the code in use. */
const source = readFileSync(join(process.cwd(), "src/lib/streets.ts"), "utf8");
const loop = source.slice(source.indexOf("  while (open.size > 0)"), source.indexOf("  if (distance[end] === Infinity)"));
const searchCode = loop.trimEnd().replace(/^ {2}/gm, "");

const longest = Math.max(...thesisResults.map((r) => r.seconds));

export default function Thesis() {
  return (
    <section id="thesis" className="py-24 md:py-36">
      <div className="shell">
        <h2 className="display display-xl rise max-w-[14ch]">Clearing the road for emergency vehicles</h2>
        <div className="mt-8 grid max-w-6xl gap-x-16 gap-y-5 text-lg leading-relaxed text-soft md:grid-cols-2 md:text-xl md:leading-relaxed">
          <p>
            For our undergraduate thesis, four of us built E³, a routing method that combines ant colony, particle
            swarm and bee colony optimisation. It keeps other traffic off the responder&apos;s path instead of sending
            the responder on a detour.
          </p>
          <p>
            We tested it in SUMO on the real streets of central Porto. Average emergency response fell from 405.5 to
            320.0 seconds, 21.1% faster than with no rerouting. For ordinary traffic, Dijkstra and A* were still
            quicker.
          </p>
        </div>
      </div>

      <div className="mt-14 grid border-y border-line md:mt-20 lg:grid-cols-[1.25fr_1fr]">
        <RouteMap />
        <CodeWindow
          file="streets.ts"
          code={searchCode}
          mark="closed.has"
          className="border-t border-line lg:border-t-0 lg:border-l"
        />
      </div>
      <p className="shell mt-5 text-soft">
        This is the code running the map: Dijkstra, one of the methods we compared E³ against. The marked line skips
        the streets you close.
      </p>

      <div className="shell mt-20 md:mt-28">
        <figure className="grid gap-x-16 gap-y-10 lg:grid-cols-[22rem_1fr]">
          <figcaption>
            <span className="block text-2xl font-medium">Average emergency response time</span>
            <span className="mt-2 block text-soft">Seconds, lower is better. Mean of eight simulation seeds.</span>
            <span className="mt-8 block max-w-[40ch] text-[15px] leading-relaxed text-soft">
              Decentralized Bio-Inspired Multi-Agent/Swarm Coordination and Emergency Protocols for Electric Vehicles.
              Supervised by Dr. Md. Khalilur Rahman, BRAC University, 2026.
            </span>
          </figcaption>
          <ol className="space-y-3">
            {thesisResults.map(({ method, seconds, lead }) => (
              <li key={method} className="relative flex h-13 items-center justify-between gap-4 px-4">
                <div
                  aria-hidden="true"
                  className={`grow-bar absolute inset-y-0 left-0 rounded-lg ${lead ? "bg-signal" : "bg-[#29282b]"}`}
                  style={{ width: `${(seconds / longest) * 100}%` }}
                />
                <span className={`relative ${lead ? "font-semibold text-night" : ""}`}>{method}</span>
                <span className={`relative tabular-nums ${lead ? "font-semibold" : "text-soft"}`}>{seconds.toFixed(1)}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
