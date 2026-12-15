import { useId } from 'react'

type SliderFieldProps = {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

export function SliderField({ label, value, min, max, onChange }: SliderFieldProps) {
  const id = useId()

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <label htmlFor={id}>{label}</label>
        <span className="font-mono text-amber">{value}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="m-0 w-full cursor-pointer accent-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
      />
    </div>
  )
}
