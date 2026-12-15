import { Link } from 'react-router-dom'
import { Logo } from '@/components/Logo'

type LabHeaderProps = {
  number: string // "01"
  title: string // "Rate limiter"
  tag: string // "token bucket"
}

export function LabHeader({ number, title, tag }: LabHeaderProps) {
  return (
    <header className="flex h-17 flex-none items-center justify-between gap-4 border-b border-border px-5 md:px-8">
      <div className="flex items-center gap-6">
        <Link to="/" aria-label="Hot Path, back to the home page">
          <Logo />
        </Link>
        <span className="hidden font-mono text-xs tracking-[0.08em] text-muted uppercase md:inline">
          Request path / Lab {number} / {title}
        </span>
      </div>

      <span className="rounded-full border border-border px-3 py-1.5 font-mono text-xs whitespace-nowrap text-muted">
        {tag}
      </span>
    </header>
  )
}
