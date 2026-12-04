import './HeroBackdrop.css'

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <div className="hero-grid absolute inset-0" />
    </div>
  )
}
