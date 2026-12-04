import type { ReactNode } from 'react'

export function ControlsCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 rounded-card border border-border bg-panel p-5">
      <span className="font-mono text-[11px] tracking-widest text-muted">CONTROLS</span>
      {children}
    </div>
  )
}

type SliderProps = {
  id: string
  label: string
  value: number
  min: number
  max: number
  step?: number
  display?: string
  onChange: (v: number) => void
}

export function Slider({ id, label, value, min, max, step = 1, display, onChange }: SliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <label htmlFor={id}>{label}</label>
        <span className="font-mono text-amber">{display ?? value}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="m-0 w-full accent-amber"
      />
    </div>
  )
}

type ButtonProps = { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost' }

export function Button({ children, onClick, variant = 'ghost' }: ButtonProps) {
  const look =
    variant === 'primary'
      ? 'h-11.5 border-0 bg-amber text-[#1a1206] font-semibold'
      : 'h-9.5 border border-border-strong bg-transparent text-text'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 cursor-pointer rounded-lg text-sm transition-colors duration-(--duration-quick) hover:brightness-110 ${look}`}
    >
      {children}
    </button>
  )
}
