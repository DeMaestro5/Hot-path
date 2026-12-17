type OutcomeGridProps = {
  kind: 'allowed' | 'blocked'
  count: number
}

const styles = {
  allowed: {
    label: '200 allowed',
    text: 'text-teal',
    square: 'bg-teal',
  },
  blocked: {
    label: '429 blocked',
    text: 'text-coral',
    square: 'border-[1.5px] border-coral bg-coral/25',
  },
} as const

export function OutcomeGrid({ kind, count }: OutcomeGridProps) {
  const { label, text, square } = styles[kind]

  return (
    <div className="flex flex-col gap-2.5">
      <span className={`font-mono text-[11px] tracking-[0.1em] uppercase ${text}`}>
        {label} · {count}
      </span>
      <div aria-hidden className="flex min-h-3.5 flex-wrap gap-1.5">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className={`size-3.5 rounded-sm ${square}`} />
        ))}
      </div>
    </div>
  )
}
