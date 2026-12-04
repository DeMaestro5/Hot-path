import { Button } from '@/components/ui/Button'

type HeroCopyProps = {
  className?: string
  onSend?: () => void
  onBrowse?: () => void
}

export function HeroCopy({ className = '', onSend, onBrowse }: HeroCopyProps) {
  return (
    <section className={`flex flex-col gap-7 ${className}`}>
      <p className="font-mono text-[13px] tracking-[0.08em] text-amber">GET /request → 200 OK</p>

      <h1 className="font-display text-[clamp(2.375rem,4.4vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
        Follow one request through a real backend.
      </h1>

      <p className="max-w-[480px] text-lg leading-[1.55] text-muted">
        Scroll to send a packet through rate limiting, auth, caching and the database. Every stop is a live
        lab that runs the real algorithm, with the code right beside it.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button onClick={onSend}>Send the request →</Button>
        <Button variant="secondary" onClick={onBrowse}>
          Browse the labs
        </Button>
      </div>

      <p className="font-mono text-xs tracking-[0.06em] text-muted">08 LABS · REAL ALGORITHMS · TYPESCRIPT</p>
    </section>
  )
}
