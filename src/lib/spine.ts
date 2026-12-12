import type { Tone } from '@/lib/stops'

export type LabStatus = 'ready' | 'soon'

// The small visual on the right of each card. One kind per layout, so the card can pick the right drawing.
export type PreviewTone = 'muted' | 'coral' | 'teal'

export type Preview =
  | { kind: 'chain'; items: string[] } // cors -> helmet -> zod
  | { kind: 'bucket'; filled: number; total: number; label: string } // dots plus a status code
  | { kind: 'tokens'; active: string; revoked: string } // RT 2 live, RT 1 crossed out
  | { kind: 'outcome'; bad: string; good: string } // rejected -> retried
  | { kind: 'compare'; items: { text: string; tone: PreviewTone }[] } // two numbers side by side

export type SpineStop = {
  id: string // '01' to '06', matches the 3D scene
  labNumber: string // which lab it opens
  title: string
  blurb: string
  tone: Tone // neutral = amber badge, coral and teal = highlighted
  labSlug: string // route: /labs/<slug>
  status: LabStatus
  preview: Preview
}

export const spineStops: SpineStop[] = [
  {
    id: '01',
    labNumber: '03',
    title: 'The edge: CORS, Helmet, validation',
    blurb:
      'Send a packet through the middleware pipeline and see which header or check stops it, and why order matters.',
    tone: 'neutral',
    labSlug: 'middleware',
    status: 'soon',
    preview: { kind: 'chain', items: ['cors', 'helmet', 'zod'] },
  },
  {
    id: '02',
    labNumber: '01',
    title: 'Rate limiter',
    blurb:
      'A token bucket in action. Set its size and refill rate, fire a burst, and watch the 429s pile up.',
    tone: 'coral',
    labSlug: 'rate-limiter',
    status: 'ready',
    preview: { kind: 'bucket', filled: 3, total: 5, label: '429' },
  },
  {
    id: '03',
    labNumber: '02',
    title: 'Auth: JWT and refresh rotation',
    blurb:
      'Log in, let a token expire, rotate it, then replay a stolen one and watch the whole session get revoked.',
    tone: 'neutral',
    labSlug: 'jwt',
    status: 'ready',
    preview: { kind: 'tokens', active: 'RT 2', revoked: 'RT 1' },
  },
  {
    id: '04',
    labNumber: '07',
    title: 'The handler: an LLM behind guardrails',
    blurb:
      'A model answer goes through validation, gets rejected when it invents something, and retries with the errors fed back.',
    tone: 'neutral',
    labSlug: 'guardrail',
    status: 'ready',
    preview: { kind: 'outcome', bad: '✕ skill', good: '✓ retry' },
  },
  {
    id: '05',
    labNumber: '04',
    title: 'Cache',
    blurb:
      'Toggle hit and miss, change the TTL, and watch latency fall from a database round trip to a memory read.',
    tone: 'teal',
    labSlug: 'cache',
    status: 'soon',
    preview: {
      kind: 'compare',
      items: [
        { text: 'miss 84ms', tone: 'muted' },
        { text: 'hit 2ms', tone: 'teal' },
      ],
    },
  },
  {
    id: '06',
    labNumber: '05',
    title: 'Postgres: index versus full scan',
    blurb:
      'Grow the table from a thousand rows to a million and compare how many rows each query has to touch.',
    tone: 'neutral',
    labSlug: 'db-index',
    status: 'ready',
    preview: {
      kind: 'compare',
      items: [
        { text: 'scan 1,000,000', tone: 'coral' },
        { text: 'index 4', tone: 'teal' },
      ],
    },
  },
]

// The two chapter cards under the stops.
export type ChapterCardData = {
  eyebrow: string
  title: string
  blurb: string
  labSlug?: string // present only when a lab exists
  status: LabStatus
}

export const chapterCards: ChapterCardData[] = [
  {
    eyebrow: 'CHAPTER 2 · NODE INTERNALS',
    title: 'The event loop',
    blurb:
      'Step through the call stack, microtasks and timers, then block the loop and watch everything wait.',
    labSlug: 'event-loop',
    status: 'ready',
  },
  {
    eyebrow: 'CHAPTER 3 · SYSTEMS AROUND IT',
    title: 'CI/CD pipeline, queues, Docker and more',
    blurb: 'Push a commit and watch build, test and deploy stages run. More labs arrive in later waves.',
    status: 'soon',
  },
]
