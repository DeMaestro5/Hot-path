type Props = { label: string; value: string; tone?: 'amber' | 'teal' | 'coral' }
const tones = { amber: 'text-amber', teal: 'text-teal', coral: 'text-coral' }

export function StatTile({ label, value, tone = 'teal' }: Props) {
  return (
    <div className="flex flex-1 flex-col gap-1 rounded-tile border border-border bg-panel px-4 py-3.5">
      <span className="font-mono text-[11px] tracking-[0.08em] text-muted">{label}</span>
      <span className={`font-display text-[28px] font-semibold ${tones[tone]}`}>{value}</span>
    </div>
  )
}
