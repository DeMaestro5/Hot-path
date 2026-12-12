import { useRef, type ReactNode } from 'react'
import { LabAction } from '@/components/LabAction'
import { useReached } from '@/hooks/useReached'
import type { SpineStop } from '@/lib/spine'
import type { Tone } from '@/lib/stops'

type StopCardProps = {
  stop: SpineStop
  preview: ReactNode
}

// Full class strings, so Tailwind can find them when it scans the file.
const badgeTone: Record<Tone, string> = {
  neutral: 'border-amber text-amber',
  coral: 'border-coral text-coral',
  teal: 'border-teal text-teal',
}

const cardTone: Record<Tone, string> = {
  neutral: 'border-border bg-panel',
  coral:
    'border-coral/45 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-coral)_9%,var(--color-panel)),var(--color-panel)_60%)]',
  teal: 'border-border bg-panel',
}

export function StopCard({ stop, preview }: StopCardProps) {
  const { id, labNumber, title, blurb, tone, labSlug, status } = stop
  const card = useRef<HTMLElement>(null)
  useReached(card)

  return (
    <article
      ref={card}
      className={`group relative flex flex-wrap items-center gap-x-8 gap-y-5 rounded-card border px-7 py-[22px] ${cardTone[tone]}`}
    >
      <span
        className={`absolute top-1/2 -left-[49px] grid size-9 -translate-y-1/2 place-items-center rounded-full border-2 bg-bg font-mono text-xs shadow-[0_0_16px_color-mix(in_srgb,currentColor_45%,transparent)] transition-[scale,opacity,box-shadow] duration-(--duration-medium) ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[reached=false]:scale-[0.85] group-data-[reached=false]:opacity-45 group-data-[reached=false]:shadow-none ${badgeTone[tone]}`}
      >
        {id}
      </span>

      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-2">
        <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
          Stop {id} · Lab {labNumber}
        </span>
        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="text-[15px] leading-normal text-muted">{blurb}</p>
      </div>

      {preview}

      <LabAction status={status} slug={labSlug} soonLabel="Coming in wave one" />
    </article>
  )
}
