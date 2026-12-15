import source from './tokenBucket.ts?raw'
import { DEFAULT_CONFIG, LINES, runBurst, snapshotAt, type BurstConfig } from './simulation'

const config = (overrides: Partial<BurstConfig> = {}): BurstConfig => ({ ...DEFAULT_CONFIG, ...overrides })

describe('runBurst', () => {
  it('produces two steps per request: refill, then a decision', () => {
    const { steps } = runBurst(config({ burst: 4 }))

    expect(steps).toHaveLength(8)
    expect(steps.map((s) => s.kind).slice(0, 2)).toEqual(['refill', expect.stringMatching(/spend|reject/)])
    expect(steps.filter((s) => s.kind === 'refill')).toHaveLength(4)
  })

  it('blocks nothing when the burst fits in the bucket', () => {
    const { steps } = runBurst(config({ capacity: 10, burst: 6 }))
    const last = steps.at(-1)!

    expect(last.allowed).toBe(6)
    expect(last.blocked).toBe(0)
  })

  it('with no refill, allows exactly the capacity and blocks the rest', () => {
    const { steps } = runBurst(config({ capacity: 10, refillPerSec: 0, burst: 25 }))
    const last = steps.at(-1)!

    expect(last.allowed).toBe(10)
    expect(last.blocked).toBe(15)
  })

  it('lets extra requests through when the refill keeps up', () => {
    const slow = runBurst(config({ refillPerSec: 0 })).steps.at(-1)!
    const fast = runBurst(config({ refillPerSec: 20 })).steps.at(-1)!

    expect(fast.allowed).toBeGreaterThan(slow.allowed)
  })

  it('accounts for every request', () => {
    const last = runBurst(config()).steps.at(-1)!

    expect(last.allowed + last.blocked).toBe(DEFAULT_CONFIG.burst)
    expect(last.allowed).toBeGreaterThan(DEFAULT_CONFIG.capacity) // the refill let some extra through
  })

  it('is deterministic: the same config gives the same trace', () => {
    expect(runBurst(config())).toEqual(runBurst(config()))
  })

  it('never lets the bucket go negative or above capacity', () => {
    const { steps } = runBurst(config({ capacity: 4, refillPerSec: 3, burst: 40 }))

    for (const step of steps) {
      expect(step.tokens).toBeGreaterThanOrEqual(0)
      expect(step.tokens).toBeLessThanOrEqual(4)
    }
  })

  it('points every step at the line of tokenBucket.ts that really does that work', () => {
    const lines = source.split('\n')
    const text = (n: number) => lines[n - 1]

    expect(text(LINES.refill)).toContain('Math.min')
    expect(text(LINES.reject)).toContain('tokens < 1')
    expect(text(LINES.spend)).toContain('tokens -= 1')
  })
})

describe('snapshotAt', () => {
  it('describes the starting state before any step', () => {
    const trace = runBurst(config())

    expect(snapshotAt(trace, -1)).toEqual({
      tokens: 10,
      allowed: 0,
      blocked: 0,
      remaining: 25,
      lastOutcome: null,
      step: null,
    })
  })

  it('keeps a request in the queue while it is refilling, and removes it once decided', () => {
    const trace = runBurst(config({ burst: 3 }))

    expect(snapshotAt(trace, 0).remaining).toBe(3) // request 0, refill step
    expect(snapshotAt(trace, 1).remaining).toBe(2) // request 0 decided
    expect(snapshotAt(trace, 5).remaining).toBe(0) // all decided
  })

  it('ends with the same totals as the last step', () => {
    const trace = runBurst(config())
    const end = snapshotAt(trace, trace.steps.length - 1)

    expect(end.remaining).toBe(0)
    expect(end.allowed + end.blocked).toBe(25)
  })

  it('reports the previous result while the next request is refilling', () => {
    const trace = runBurst(config({ capacity: 1, refillPerSec: 0, burst: 3 }))

    expect(snapshotAt(trace, 1).lastOutcome).toBe('allowed') // request 0 spent the only token
    expect(snapshotAt(trace, 2).lastOutcome).toBe('allowed') // request 1 refilling, still shows request 0
    expect(snapshotAt(trace, 3).lastOutcome).toBe('blocked') // request 1 rejected
  })
})
