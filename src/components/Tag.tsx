/** Wraps a heading like a self-closing component tag. The brackets are visual only. */
export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="text-signal">
        &lt;
      </span>
      {children}
      <span aria-hidden="true" className="text-signal">
        /&gt;
      </span>
    </>
  );
}
