import { parseCode, type CommentTone } from '@/lib/codeLines'

type CodePanelProps = {
  fileName: string
  source: string
  active: { line: number; label: string } | null // the line that is running, if any
}

const commentTone: Record<CommentTone, string> = {
  ok: 'text-teal',
  error: 'text-coral',
  plain: 'text-faint',
}

export function CodePanel({ fileName, source, active }: CodePanelProps) {
  const lines = parseCode(source)

  return (
    <section
      aria-label="Source code"
      className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-card border border-border bg-panel"
    >
      <div className="flex h-11 flex-none items-center justify-between gap-4 border-b border-border px-5 font-mono text-xs">
        <span className="text-text">{fileName}</span>
        {active && (
          <span className="text-muted">
            line {active.line} is running: <span className="text-amber">{active.label}</span>
          </span>
        )}
      </div>

      <pre className="m-0 flex-1 overflow-auto py-3 font-mono text-[13.5px] leading-[1.7] text-text/80">
        <code className="block w-max min-w-full">
          {lines.map(({ code, comment, tone }, i) => {
            const number = i + 1
            const running = active?.line === number
            return (
              <div
                key={number}
                aria-current={running ? 'true' : undefined}
                className={`flex ${
                  running
                    ? 'bg-amber/10 text-[color-mix(in_srgb,var(--color-amber)_35%,white)] shadow-[inset_3px_0_0_var(--color-amber)]'
                    : ''
                }`}
              >
                <span
                  aria-hidden
                  className={`w-13 flex-none pr-5 text-right select-none ${running ? 'text-amber' : 'text-faint'}`}
                >
                  {number}
                </span>
                <span className="pr-5 whitespace-pre">
                  {code}
                  {comment && <span className={commentTone[tone]}>{comment}</span>}
                </span>
              </div>
            )
          })}
        </code>
      </pre>
    </section>
  )
}
