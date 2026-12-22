"use client";

import { useEffect, useRef, useState } from "react";
import { featuredProjects, links, otherProjects, roles, skills } from "@/lib/content";

type Entry = { id: number; command: string; output: React.ReactNode };

const HOME = "sakib@dhaka";
const suggestions = ["whoami", "experience", "projects", "skills", "open seatlock"];

const targets: Record<string, string> = {
  ...Object.fromEntries(featuredProjects.map((p) => [p.name.toLowerCase().replaceAll(" ", ""), p.live])),
  github: links.github,
  linkedin: links.linkedin,
  cv: links.resume,
};

function Rows({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className="grid gap-x-8 sm:grid-cols-[max-content_1fr]">
      {rows.map(([term, detail]) => (
        <div key={term} className="mb-2 sm:contents">
          <dt className="text-[#8fbcf5]">{term}</dt>
          <dd className="text-soft sm:mb-1">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function run(command: string): React.ReactNode {
  const [name, ...rest] = command.toLowerCase().split(/\s+/);
  const argument = rest.join("");

  switch (name) {
    case "help":
      return (
        <Rows
          rows={[
            ["whoami", "who I am"],
            ["experience", "where I have worked"],
            ["projects", "what I have built"],
            ["skills", "what I work with"],
            ["contact", "how to reach me"],
            ["open <name>", Object.keys(targets).join(", ")],
            ["clear", "empty the screen"],
          ]}
        />
      );
    case "whoami":
      return (
        <p className="max-w-[62ch]">
          Shahriar Sakib, software engineer at PlanPost AI in Dhaka. CSE graduate of BRAC University. I work mostly in
          TypeScript, from PostgreSQL to React.
        </p>
      );
    case "experience":
      return (
        <Rows
          rows={[
            ...roles.map((role) => [role.period, `${role.title}, PlanPost AI`] as const),
            ["Jul 2026", "Backend Developer Intern, Prodigy InfoTech"],
          ]}
        />
      );
    case "projects":
    case "ls":
      return <Rows rows={[...featuredProjects, ...otherProjects].map((p) => [p.name, p.tech] as const)} />;
    case "skills":
      return <Rows rows={skills} />;
    case "contact":
      return (
        <a href={`mailto:${links.email}`} className="text-signal underline underline-offset-4">
          {links.email}
        </a>
      );
    case "open": {
      const url = Object.hasOwn(targets, argument) ? targets[argument] : undefined;
      if (!url) return <p>Nothing called &quot;{rest.join(" ")}&quot;. Try: {Object.keys(targets).join(", ")}</p>;
      window.open(url, "_blank", "noopener,noreferrer");
      return (
        <p>
          Opening{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-signal underline underline-offset-4">
            {url.replace("https://", "")}
          </a>
        </p>
      );
    }
    case "sudo":
      return <p>Nice try. Permission denied.</p>;
    default:
      return <p>{name}: command not found. Type help to see what works.</p>;
  }
}

export default function Terminal() {
  const [entries, setEntries] = useState<Entry[]>(() =>
    ["whoami", "experience"].map((command, id) => ({ id, command, output: run(command) })),
  );
  const [value, setValue] = useState("");
  const [recall, setRecall] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (nextId.current > 2) screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  const execute = (raw: string) => {
    const command = raw.trim();
    setValue("");
    setRecall(0);
    if (!command) return;
    setHistory((past) => [...past, command]);
    if (command.toLowerCase() === "clear") return setEntries([]);
    const entry = { id: nextId.current++, command, output: run(command) };
    setEntries((past) => [...past, entry]);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const next = Math.min(history.length, Math.max(0, recall + (event.key === "ArrowUp" ? 1 : -1)));
    setRecall(next);
    setValue(next === 0 ? "" : history[history.length - next]);
  };

  const prompt = (
    <span className="shrink-0 text-signal">
      {HOME}
      <span className="text-soft">:~$</span>
    </span>
  );

  return (
    <section id="terminal" aria-label="Terminal" className="pt-20 md:pt-28">
      <div className="shell">
        <div className="overflow-hidden rounded-2xl border border-line bg-raised font-mono text-sm leading-7 md:text-base md:leading-8">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 text-sm text-soft md:px-8">
            <span>{HOME}</span>
            <span>bash</span>
          </div>

          <div
            ref={screen}
            onClick={() => window.getSelection()?.isCollapsed && input.current?.focus({ preventScroll: true })}
            className="h-[24rem] overflow-y-auto px-5 py-6 md:h-[27rem] md:px-8"
          >
            <div role="log" className="space-y-5">
              {entries.map(({ id, command, output }) => (
                <div key={id}>
                  <p className="flex gap-3">
                    {prompt}
                    <span>{command}</span>
                  </p>
                  <div className="mt-1">{output}</div>
                </div>
              ))}
            </div>
            <form
              className={`flex gap-3 ${entries.length ? "mt-5" : ""}`}
              onSubmit={(event) => {
                event.preventDefault();
                execute(value);
              }}
            >
              {prompt}
              <input
                ref={input}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Terminal command"
                placeholder="type help"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="go"
                className="min-w-0 grow bg-transparent text-base outline-none placeholder:text-[#8b867c]"
              />
            </form>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4 md:px-8">
            {suggestions.map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => execute(command)}
                className="min-h-11 rounded-lg border border-line px-4 text-sm transition-colors hover:border-signal hover:text-signal"
              >
                {command}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
