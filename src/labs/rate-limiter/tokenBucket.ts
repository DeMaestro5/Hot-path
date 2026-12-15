export function createBucket(capacity: number, refillPerSec: number, now: () => number = Date.now) {
  let tokens = capacity
  let last = now()

  function take(): boolean {
    const t = now()
    tokens = Math.min(capacity, tokens + ((t - last) / 1000) * refillPerSec)
    last = t
    if (tokens < 1) return false
    tokens -= 1
    return true
  }
  return { take, level: () => tokens }
}
