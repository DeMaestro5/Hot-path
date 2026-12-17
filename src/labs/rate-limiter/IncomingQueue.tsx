type IncomingQueueProps = {
  remaining: number // requests still waiting
}

// The queue shows at most this many squares, fading out: it is a stream, not a full list.
const FADE = [1, 1, 1, 1, 0.8, 0.6, 0.45, 0.3]

export function IncomingQueue({ remaining }: IncomingQueueProps) {
  const visible = Math.min(remaining, FADE.length)

  return (
    <div className="flex flex-1 flex-col justify-center gap-3.5 px-7">
      <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
        Incoming · {remaining} {remaining === 1 ? 'request' : 'requests'}
      </span>

      <div aria-hidden className="flex h-[18px] gap-2">
        {FADE.slice(0, visible).map((opacity, i) => (
          <div key={i} className="size-[18px] rounded-[5px] bg-amber" style={{ opacity }} />
        ))}
      </div>

      <div className="h-0.5 w-full bg-[linear-gradient(90deg,var(--color-amber),transparent)] shadow-[0_0_14px_color-mix(in_srgb,var(--color-amber)_60%,transparent)]" />
    </div>
  )
}
