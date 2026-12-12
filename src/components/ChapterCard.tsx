import { LabAction } from '@/components/LabAction'
import type { ChapterCardData } from '@/lib/spine'

export function ChapterCard({ eyebrow, title, blurb, labSlug, status }: ChapterCardData) {
  return (
    <article className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5 rounded-card border border-dashed border-border-strong px-7 py-6">
      <span className="font-mono text-xs tracking-[0.1em] text-amber uppercase">{eyebrow}</span>
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      <p className="text-[15px] leading-normal text-muted">{blurb}</p>
      <LabAction status={status} slug={labSlug} />
    </article>
  )
}
