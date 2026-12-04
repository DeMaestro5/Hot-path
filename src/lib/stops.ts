export type Tone = 'neutral' | 'coral' | 'teal'

export type Stop = {
  id: string
  name: string
  tone: Tone
}

export const stops: Stop[] = [
  { id: '01', name: 'Edge', tone: 'neutral' },
  { id: '02', name: 'Limiter', tone: 'coral' },
  { id: '03', name: 'Auth', tone: 'neutral' },
  { id: '04', name: 'Handler', tone: 'neutral' },
  { id: '05', name: 'Cache', tone: 'teal' },
  { id: '06', name: 'Postgres', tone: 'neutral' },
]
