type SegmentedControlProps<T extends string | number> = {
  label: string // read out by screen readers, not shown
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  format?: (option: T) => string
}

export function SegmentedControl<T extends string | number>({
  label,
  options,
  value,
  onChange,
  format = String,
}: SegmentedControlProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex rounded-lg bg-panel-2 p-[3px] font-mono text-xs">
      {options.map((option) => {
        const selected = option === value
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors duration-(--duration-quick) focus-visible:outline-2 focus-visible:outline-amber ${
              selected ? 'bg-border-strong text-text' : 'text-muted hover:text-text'
            }`}
          >
            {format(option)}
          </button>
        )
      })}
    </div>
  )
}
