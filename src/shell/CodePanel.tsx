type Props = { file: string; lines: string[]; activeLine: number | null; caption?: string }

// activeLine is 1-based and comes from the simulation, so the lit line is always the line that is really running.
export function CodePanel({ file, lines, activeLine, caption }: Props) {
  return (
    <>
      <div className="flex h-11 flex-none items-center justify-between border-b border-border px-5 font-mono text-xs">
        <span>{file}</span>
        {activeLine && (
          <span className="text-muted">
            line {activeLine} is running
            {caption ? (
              <>
                : <span className="text-amber">{caption}</span>
              </>
            ) : null}
          </span>
        )}
      </div>
      <pre className="m-0 flex-1 overflow-auto py-3 font-mono text-[13.5px] leading-[1.7] text-[#c3ccd6]">
        {lines.map((text, i) => {
          const n = i + 1
          const on = n === activeLine
          return (
            <div
              key={n}
              className={
                on ? 'flex bg-amber/10 text-[#ffe2b8] shadow-[inset_3px_0_0_var(--color-amber)]' : 'flex'
              }
            >
              <span className={`w-13 flex-none pr-5 text-right ${on ? 'text-amber' : 'text-faint'}`}>
                {n}
              </span>
              <span>{text}</span>
            </div>
          )
        })}
      </pre>
    </>
  )
}
