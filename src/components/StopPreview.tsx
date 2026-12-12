import { Fragment } from 'react'
import type { Preview, PreviewTone } from '@/lib/spine'

const toneText: Record<PreviewTone, string> = {
  muted: 'text-muted',
  coral: 'text-coral',
  teal: 'text-teal',
}

function Chip({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`rounded-md border border-border-strong px-2 py-[5px] ${className}`}>{children}</span>
  )
}

function renderPreview(preview: Preview) {
  switch (preview.kind) {
    case 'chain':
      return (
        <div className="flex items-center gap-1.5">
          {preview.items.map((item, i) => (
            <Fragment key={item}>
              {i > 0 && <span>→</span>}
              <Chip>{item}</Chip>
            </Fragment>
          ))}
        </div>
      )

    case 'bucket':
      return (
        <div className="flex items-center gap-1">
          {Array.from({ length: preview.total }, (_, i) =>
            i < preview.filled ? (
              <span key={i} className="size-3 rounded-full bg-amber" />
            ) : (
              <span key={i} className="size-3 rounded-full border-[1.5px] border-dashed border-[#3a4350]" />
            ),
          )}
          <span className="ml-2 text-coral">{preview.label}</span>
        </div>
      )

    case 'tokens':
      return (
        <div className="flex items-center gap-1.5">
          <Chip className="border-teal/40 text-teal">{preview.active}</Chip>
          <Chip className="line-through">{preview.revoked}</Chip>
        </div>
      )

    case 'outcome':
      return (
        <div className="flex gap-2">
          <span className="text-coral">{preview.bad}</span>
          <span>→</span>
          <span className="text-teal">{preview.good}</span>
        </div>
      )

    case 'compare':
      return (
        <div className="flex gap-2.5">
          {preview.items.map((item) => (
            <span key={item.text} className={toneText[item.tone]}>
              {item.text}
            </span>
          ))}
        </div>
      )

    default: {
      const unreachable: never = preview
      return unreachable
    }
  }
}

export function StopPreview({ preview }: { preview: Preview }) {
  return (
    <div aria-hidden className="shrink-0 font-mono text-[11px] text-muted">
      {renderPreview(preview)}
    </div>
  )
}
