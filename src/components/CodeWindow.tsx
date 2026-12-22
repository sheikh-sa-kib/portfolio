const TOKENS =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|\b(export|const|let|for|of|if|while|break|continue|return|as|new|null)\b|\b(\d[\d.]*|Infinity)\b|\b([A-Za-z]\w*)(?=\()|\b([A-Za-z]\w*)(?=:)/g;
const COLORS = ["text-[#96918a]", "text-[#b9d48b]", "text-signal", "text-[#f2c879]", "text-[#8fbcf5]", "text-[#8fbcf5]"];

function highlight(line: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKENS)) {
    const kind = match.slice(1).findIndex((group) => group !== undefined);
    parts.push(line.slice(last, match.index));
    parts.push(
      <span key={match.index} className={COLORS[kind]}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  parts.push(line.slice(last));
  return parts;
}

type Props = { file: string; code: string; mark?: string; className?: string };

/** An editor pane with line numbers. `mark` highlights the lines that contain it. */
export default function CodeWindow({ file, code, mark, className = "" }: Props) {
  return (
    <figure className={`flex flex-col overflow-hidden bg-raised text-bone ${className}`}>
      <figcaption className="border-b border-line font-mono text-sm">
        <span className="inline-block border-b-2 border-signal bg-night px-5 py-3">{file}</span>
      </figcaption>
      <pre className="grow py-5 font-mono text-[13px] leading-7 md:text-[15px] md:leading-8">
        <code>
          {code.split("\n").map((line, i) => (
            <span key={i} className={`flex pr-5 ${mark && line.includes(mark) ? "bg-signal/15" : ""}`}>
              <span aria-hidden="true" className="w-12 shrink-0 pr-5 text-right text-[#77736c] select-none md:w-16">
                {i + 1}
              </span>
              <span className="min-w-0 break-words whitespace-pre-wrap">{line ? highlight(line) : " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
