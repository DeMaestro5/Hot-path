import type { ReactNode } from 'react'

export function InPracticeNote({ children }: { children: ReactNode }) {
  return (
    <aside className="flex flex-col gap-1.5 rounded-tile border border-dashed border-border-strong p-4">
      <span className="font-mono text-[11px] tracking-[0.1em] text-amber uppercase">In practice</span>
      <p className="text-sm leading-normal text-muted">{children}</p>
    </aside>
  )
}
