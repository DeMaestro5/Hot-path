import { createBucket } from './tokenBucket'

// Lines of tokenBucket.ts that the lab highlights. simulation.test.ts checks they still point at the right code.
export const LINES = { refill: 7, reject: 9, spend: 10 } as const

export type Outcome = 'allowed' | 'blocked'

export type BurstConfig = {
  capacity: number // bucket size
  refillPerSec: number // tokens added per second
  burst: number // how many requests arrive
  gapMs: number // time between two requests of the burst
}

export const DEFAULT_CONFIG: BurstConfig = { capacity: 10, refillPerSec: 2, burst: 25, gapMs: 150 }

// One thing that happens on screen: a line of the code runs and the numbers change.
export type Step = {
  request: number // which request (0-based) this step belongs to
  kind: 'refill' | 'reject' | 'spend'
  line: number // line of tokenBucket.ts that is running
  label: string // short text for "line 7 is running: ..."
  tokens: number // tokens in the bucket after this step
  allowed: number // totals so far, after this step
  blocked: number
  atMs: number // simulated time of the request
  lastOutcome: Outcome | null // result of the most recent request that is finished
}

export type Trace = {
  config: BurstConfig
  steps: Step[]
}

export function runBurst(config: BurstConfig): Trace {
  let clock = 0
  const bucket = createBucket(config.capacity, config.refillPerSec, () => clock)

  const steps: Step[] = []
  let allowed = 0
  let blocked = 0
  let lastOutcome: Outcome | null = null

  for (let request = 0; request < config.burst; request++) {
    clock = request * config.gapMs

    // Run the REAL bucket, then read what it did. We never re-implement the maths here.
    const ok = bucket.take()
    const after = bucket.level()
    const refilled = ok ? after + 1 : after // level right after line 7, before a token was spent

    steps.push({
      request,
      kind: 'refill',
      line: LINES.refill,
      label: 'refill the bucket',
      tokens: refilled,
      allowed,
      blocked,
      atMs: clock,
      lastOutcome,
    })

    if (ok) allowed++
    else blocked++
    lastOutcome = ok ? 'allowed' : 'blocked'

    steps.push({
      request,
      kind: ok ? 'spend' : 'reject',
      line: ok ? LINES.spend : LINES.reject,
      label: ok ? 'spend a token' : 'not enough tokens, reject',
      tokens: after,
      allowed,
      blocked,
      atMs: clock,
      lastOutcome,
    })
  }

  return { config, steps }
}

// Everything the screen needs to draw one moment of the run.
export type Snapshot = {
  tokens: number
  allowed: number
  blocked: number
  remaining: number // requests still waiting in the incoming queue
  lastOutcome: Outcome | null
  step: Step | null // null before the first step
}

// index -1 means "before anything has run".
export function snapshotAt(trace: Trace, index: number): Snapshot {
  const { capacity, burst } = trace.config
  const step = trace.steps[index]

  if (!step) {
    return { tokens: capacity, allowed: 0, blocked: 0, remaining: burst, lastOutcome: null, step: null }
  }

  return {
    tokens: step.tokens,
    allowed: step.allowed,
    blocked: step.blocked,
    // while a request is being refilled it is still "in flight"; once decided it has left the queue
    remaining: step.kind === 'refill' ? burst - step.request : burst - step.request - 1,
    lastOutcome: step.lastOutcome,
    step,
  }
}
