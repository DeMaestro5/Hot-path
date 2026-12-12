import { stops, type Tone } from '@/lib/stops'

const numberColor: Record<Tone, string> = {
  neutral: 'text-text',
  coral: 'text-coral',
  teal: 'text-teal',
}

export function StopLegend() {
  return (
    <ol className="flex list-none flex-wrap justify-center gap-x-[22px] gap-y-2 p-0 font-mono text-xs tracking-[0.06em] text-muted">
      {stops.map((stop) => (
        <li key={stop.id} className="flex gap-1.5">
          <span className={numberColor[stop.tone]}>{stop.id}</span>
          {stop.name}
        </li>
      ))}
    </ol>
  )
}
