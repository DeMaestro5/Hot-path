import { Link, useParams } from 'react-router-dom'

export function LabPage() {
  const { slug } = useParams()
  return (
    <main className="flex min-h-screen flex-col items-start justify-center gap-4 bg-bg px-5 text-text md:px-16">
      <p className="font-mono text-xs tracking-[0.1em] text-amber uppercase">Lab</p>
      <h1 className="font-display text-4xl font-semibold">{slug}</h1>
      <Link to="/" className="font-mono text-sm text-muted hover:text-text">
        ← Back to the path
      </Link>
    </main>
  )
}
