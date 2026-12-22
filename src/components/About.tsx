import Image from "next/image";
import CodeWindow from "./CodeWindow";
import Tag from "./Tag";
import { education, skills } from "@/lib/content";

const key = (group: string) => group.toLowerCase().replace(/ (\w)/g, (_, letter: string) => letter.toUpperCase());

const skillsCode = `export const skills = {
${skills
  .map(([group, list]) => `  ${key(group)}: [${list.split(", ").map((item) => `"${item}"`).join(", ")}],`)
  .join("\n")}
};`;

export default function About() {
  return (
    <section id="about" className="bg-bone py-24 text-night md:py-36">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,30rem)_1fr]">
          <Image
            src="/images/shahriar-sakib.webp"
            alt="Shahriar Sakib"
            width={880}
            height={1140}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[4/5] w-full max-w-[30rem] rounded-3xl object-cover object-[50%_60%]"
          />
          <div className="flex flex-col justify-between gap-14">
            <div>
              <h2 className="display display-xl">
                <Tag>About</Tag>
              </h2>
              <p className="mt-8 max-w-[44ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
                I studied Computer Science &amp; Engineering at BRAC University and joined PlanPost AI in 2026. Most of
                my work sits where products meet other people&apos;s APIs, so I care about clear errors, safe payments
                and code the next person can follow.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-medium">Education</h3>
              <ul className="mt-5">
                {education.map((item) => (
                  <li key={item.school} className="grid gap-x-8 border-t border-night/20 py-4 sm:grid-cols-[1fr_auto]">
                    <p className="text-lg font-medium">{item.school}</p>
                    <p className="tabular-nums sm:text-right">{item.year}</p>
                    <p className="text-[#5a554c]">{item.award}</p>
                    <p className="text-[#5a554c] tabular-nums sm:text-right">{item.result}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[#5a554c]">
                Certified in Full Stack SQA by Road to SDET, 2026. Native Bangla, proficient English.
              </p>
            </div>
          </div>
        </div>

        <div id="skills" className="mt-24 md:mt-32">
          <h3 className="display text-[clamp(1.9rem,4vw,3.75rem)] uppercase">Skills</h3>
          <CodeWindow file="skills.ts" code={skillsCode} className="mt-10 rounded-2xl" />
        </div>
      </div>
    </section>
  );
}
