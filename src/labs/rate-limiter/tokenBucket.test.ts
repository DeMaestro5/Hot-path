import { createBucket } from './tokenBucket'

// A fake clock: the test decides what time it is, so nothing here ever waits.
function fakeClock() {
  let time = 0
  return {
    now: () => time,
    advance: (ms: number) => {
      time += ms
    },
  }
}

describe('createBucket', () => {
  it('starts full and lets a burst through until it is empty', () => {
    const clock = fakeClock()
    const { take } = createBucket(3, 1, clock.now)

    expect([take(), take(), take(), take()]).toEqual([true, true, true, false])
  })

  it('refills at the given rate', () => {
    const clock = fakeClock()
    const { take } = createBucket(2, 1, clock.now)
    take()
    take() // empty

    clock.advance(1000) // one token comes back
    expect(take()).toBe(true)
    expect(take()).toBe(false)
  })

  it('refills in fractions, so a request must wait for a whole token', () => {
    const clock = fakeClock()
    const { take, level } = createBucket(1, 2, clock.now)
    take() // empty

    clock.advance(400) // 0.8 of a token
    expect(take()).toBe(false)
    expect(level()).toBeCloseTo(0.8)

    clock.advance(200) // now 1.2 in total
    expect(take()).toBe(true)
  })

  it('never holds more than its capacity, however long it idles', () => {
    const clock = fakeClock()
    const { take, level } = createBucket(3, 5, clock.now)
    take()

    clock.advance(60_000)
    take()
    expect(level()).toBe(2) // capped at 3, then one spent

    expect([take(), take(), take()]).toEqual([true, true, false])
  })

  it('never recovers when the refill rate is zero', () => {
    const clock = fakeClock()
    const { take } = createBucket(1, 0, clock.now)
    take()

    clock.advance(10 * 60_000)
    expect(take()).toBe(false)
  })

  it('reports the current level', () => {
    const clock = fakeClock()
    const { take, level } = createBucket(5, 1, clock.now)
    expect(level()).toBe(5)
    take()
    expect(level()).toBe(4)
  })
})
