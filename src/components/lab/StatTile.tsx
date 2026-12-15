type Tone = 'teal' | 'coral' | 'amber'

type StatTileProps = {
  label: string
  value: string | number
  tone: Tone
}

// Full class strings, so Tailwind can find them when it scans the file.
const valueTone: Record<Tone, string> = {
  teal: 'text-teal',
  coral: 'text-coral',
  amber: 'text-amber',
}

export function StatTile({ label, value, tone }: StatTileProps) {
  return (
    <div className="flex flex-1 flex-col gap-1 rounded-tile border border-border bg-panel px-4 py-3.5">
      <span className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">{label}</span>
      <span className={`font-display text-[28px] font-semibold tabular-nums ${valueTone[tone]}`}>
        {value}
      </span>
    </div>
  )
}
