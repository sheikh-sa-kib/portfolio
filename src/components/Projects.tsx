import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Tag from "./Tag";
import { featuredProjects, otherProjects } from "@/lib/content";

const surfaces = ["bg-[#f4c9c4] text-[#2b1214]", "bg-[#2546d8] text-white", "bg-[#e9dfcf] text-[#1d1914]", "bg-[#1f5c45] text-white", "bg-[#c9b8f5] text-[#1c1430]", "bg-[#f3c969] text-[#2a1e05]"];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-36">
      <div className="shell">
        <h2 className="display display-xl rise">
          <Tag>Projects</Tag>
        </h2>

        <div className="mt-14 space-y-6 md:mt-20 md:space-y-10">
          {featuredProjects.map((project, i) => (
            <article
              key={project.name}
              className={`overflow-hidden rounded-3xl lg:sticky lg:grid lg:min-h-[min(40rem,calc(100svh-8rem))] lg:grid-cols-[1fr_1.5fr] ${surfaces[i]}`}
              style={{ top: `${5.5 + i * 0.75}rem` }}
            >
              <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
                <div>
                  <h3 className="display text-[clamp(2.25rem,4vw,3.75rem)]">{project.name}</h3>
                  <p className="mt-3 text-lg">
                    {project.kind}, {project.year}
                  </p>
                </div>
                <div>
                  <p className="max-w-[44ch] text-lg leading-relaxed">{project.summary}</p>
                  <p className="mt-4 max-w-[44ch] font-mono text-[15px] leading-relaxed">{project.tech}</p>
                  <p className="mt-7 flex flex-wrap gap-3 font-medium">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-night px-5 py-3 text-bone transition-colors hover:bg-black focus-visible:outline-current"
                    >
                      Visit site<span className="sr-only">: {project.name}</span>
                      <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    {project.code.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-current px-5 py-3 focus-visible:outline-current"
                      >
                        <span className="reveal-line">{repo.label}</span>
                        <span className="sr-only">: {project.name}</span>
                      </a>
                    ))}
                  </p>
                </div>
              </div>
              <div className="flex flex-col bg-night lg:m-4 lg:overflow-hidden lg:rounded-2xl">
                <p className="border-b border-line px-5 py-3 font-mono text-sm text-soft">{project.live.replace("https://", "")}</p>
                <div className="relative aspect-[16/10] lg:aspect-auto lg:grow">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-contain"
                />
                </div>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-24 md:mt-36">
          {otherProjects.map((project) => (
            <li key={project.name} className="rise grid gap-x-12 gap-y-4 border-t border-line py-9 lg:grid-cols-[1.1fr_1fr_8rem] lg:items-baseline">
              <h3 className="display max-w-[18ch] text-3xl leading-[1.05] md:text-[2.75rem]">{project.name}</h3>
              <div>
                <p className="max-w-[52ch] text-lg leading-relaxed">{project.summary}</p>
                <p className="mt-2 font-mono text-[15px] text-soft">
                  {project.tech}, {project.year}
                </p>
              </div>
              {project.code && (
                <a href={project.code} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 font-medium text-signal lg:justify-self-end">
                  <span className="reveal-line">View code</span>
                  <span className="sr-only">: {project.name}</span>
                  <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
