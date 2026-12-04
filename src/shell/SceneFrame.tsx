import type { ReactNode } from 'react'

type Props = {
  lab: string // "LAB 01"
  title: string // "Rate limiter"
  tags: string[]
  heading: string
  intro: string
  stage: ReactNode
  code: ReactNode
  controls: ReactNode
  builtForReal: string
}

// One layout for every lab: header, left column (stage over code), right column (controls and readouts).
// Why a component: the five lab boards on the canvas differ only in content.
export function SceneFrame(p: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <header className="flex h-17 flex-none items-center justify-between border-b border-border px-8">
        <div className="flex items-center gap-6">
          <span className="font-display text-[15px] font-semibold tracking-[0.14em] uppercase">Hot Path</span>
          <span className="font-mono text-xs tracking-[0.08em] text-muted">
            REQUEST PATH / {p.lab.toUpperCase()} / {p.title.toUpperCase()}
          </span>
        </div>
        <div className="flex gap-2 font-mono text-xs">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-border px-3 py-1.5 text-muted">
              {t}
            </span>
          ))}
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-7 p-8 lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-4xl font-semibold tracking-tight">{p.heading}</h2>
            <p className="m-0 max-w-[780px] leading-relaxed text-muted">{p.intro}</p>
          </div>
          <section
            aria-label="Stage"
            className="min-h-[330px] rounded-card border border-border bg-panel p-5"
          >
            {p.stage}
          </section>
          <section
            aria-label="Source code"
            className="flex min-h-[260px] flex-col overflow-hidden rounded-card border border-border bg-panel"
          >
            {p.code}
          </section>
        </div>

        <aside aria-label="Controls" className="flex w-full flex-none flex-col gap-4 lg:w-[340px]">
          {p.controls}
          <div className="flex flex-col gap-1.5 rounded-tile border border-dashed border-border-strong p-4">
            <span className="font-mono text-[11px] tracking-widest text-amber">IN PRACTICE</span>
            <span className="text-sm leading-normal text-muted">{p.builtForReal}</span>
          </div>
        </aside>
      </main>
    </div>
  )
}
