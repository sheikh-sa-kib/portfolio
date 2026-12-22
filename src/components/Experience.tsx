import Tag from "./Tag";
import Timeline from "./Timeline";
import { roles } from "@/lib/content";

/** A commit on the career branch. The first one of each role is larger. */
function Commit({ first, children }: { first?: boolean; children: React.ReactNode }) {
  return (
    <div className="relative py-7 pl-9 md:py-9 md:pl-14">
      <span
        data-node
        aria-hidden="true"
        className={`rail-node ${first ? "rail-node-first top-8 size-6 md:top-11" : "top-9 size-4 md:top-12"}`}
      />
      {children}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-36">
      <div className="shell">
        <h2 className="display display-xl rise">
          <Tag>Experience</Tag>
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft md:text-xl md:leading-relaxed">
          PlanPost AI is an AI marketing platform by Ads Pillar. I work across its customer app, API and admin panel.
        </p>

        <Timeline className="mt-14 md:mt-20">
          {roles.map((role, r) => (
            <article key={role.title} className="grid gap-x-16 lg:grid-cols-[22rem_1fr]">
              <div className="h-fit pb-6 lg:sticky lg:top-28 lg:py-9">
                <h3 className="text-2xl font-medium">{role.title}</h3>
                <p className="mt-2 text-soft">PlanPost AI, full-time</p>
                <p className="font-mono text-[15px] text-soft">{role.period}</p>
                {r === 0 && (
                  <p className="mt-4 w-fit rounded-md bg-signal px-2.5 py-1 font-mono text-sm font-medium text-night">
                    HEAD → main
                  </p>
                )}
              </div>
              <dl data-rail className="rail mb-14 ml-3 lg:mb-0">
                {role.work.map(([area, detail], i) => (
                  <Commit key={area} first={i === 0}>
                    <div className="rise md:grid md:grid-cols-2 md:items-baseline md:gap-10">
                      <dt className="display text-3xl md:text-[2.75rem]">{area}</dt>
                      <dd className="mt-3 max-w-[48ch] text-lg leading-relaxed text-soft md:mt-0">{detail}</dd>
                    </div>
                  </Commit>
                ))}
              </dl>
            </article>
          ))}

          <article className="grid gap-x-16 lg:grid-cols-[22rem_1fr]">
            <div className="pb-6 lg:py-9">
              <h3 className="text-2xl font-medium">Backend Developer Intern</h3>
              <p className="mt-2 text-soft">Prodigy InfoTech</p>
              <p className="font-mono text-[15px] text-soft">Jul 2026</p>
            </div>
            <div data-rail className="rail ml-3">
              <Commit first>
                <p className="max-w-[58ch] text-lg leading-relaxed text-soft">
                  Built a REST API with Node.js, Express, PostgreSQL and Prisma, with JWT authentication, role-based
                  access and Redis caching.
                </p>
              </Commit>
            </div>
          </article>
        </Timeline>
      </div>
    </section>
  );
}
