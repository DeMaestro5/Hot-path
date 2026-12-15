import { act, renderHook } from '@testing-library/react'
import { useSimulation } from './useSimulation'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useSimulation', () => {
  it('starts idle: full bucket, nothing run', () => {
    const { result } = renderHook(() => useSimulation())

    expect(result.current.playing).toBe(false)
    expect(result.current.snapshot.step).toBeNull()
    expect(result.current.snapshot.tokens).toBe(10)
    expect(result.current.snapshot.remaining).toBe(25)
  })

  it('step moves exactly one step forward and stays paused', () => {
    const { result } = renderHook(() => useSimulation())

    act(() => result.current.step())

    expect(result.current.snapshot.step?.kind).toBe('refill')
    expect(result.current.playing).toBe(false)
  })

  it('fire starts playing and keeps advancing with time', () => {
    const { result } = renderHook(() => useSimulation())

    act(() => result.current.fire())
    expect(result.current.playing).toBe(true)
    expect(result.current.snapshot.step?.request).toBe(0)

    act(() => vi.advanceTimersByTime(280 * 4)) // four steps at 1x = two requests further
    expect(result.current.snapshot.step?.request).toBe(2)
  })

  it('pause stops the clock', () => {
    const { result } = renderHook(() => useSimulation())
    act(() => result.current.fire())
    act(() => result.current.pause())

    const before = result.current.snapshot.step
    act(() => vi.advanceTimersByTime(5000))

    expect(result.current.snapshot.step).toBe(before)
  })

  it('2x speed runs twice as fast as 1x', () => {
    const { result } = renderHook(() => useSimulation())
    act(() => result.current.setSpeed(2))
    act(() => result.current.fire())

    act(() => vi.advanceTimersByTime(280)) // at 2x one step takes 140ms, so two steps fit

    expect(result.current.snapshot.step?.request).toBe(1)
    expect(result.current.snapshot.step?.kind).toBe('refill')
  })

  it('stops by itself at the end of the burst', () => {
    const { result } = renderHook(() => useSimulation())
    act(() => result.current.fire())

    act(() => vi.advanceTimersByTime(60_000))

    expect(result.current.finished).toBe(true)
    expect(result.current.playing).toBe(false)
    expect(result.current.snapshot.remaining).toBe(0)
  })

  it('play after the end replays from the start', () => {
    const { result } = renderHook(() => useSimulation())
    act(() => result.current.fire())
    act(() => vi.advanceTimersByTime(60_000))

    act(() => result.current.play())

    expect(result.current.finished).toBe(false)
    expect(result.current.playing).toBe(true)
    expect(result.current.snapshot.step).toBeNull()
  })

  it('reset goes back to the start', () => {
    const { result } = renderHook(() => useSimulation())
    act(() => result.current.fire())
    act(() => vi.advanceTimersByTime(1000))

    act(() => result.current.reset())

    expect(result.current.playing).toBe(false)
    expect(result.current.snapshot.step).toBeNull()
  })

  it('changing a setting starts a new run with the new numbers', () => {
    const { result } = renderHook(() => useSimulation())
    act(() => result.current.fire())
    act(() => vi.advanceTimersByTime(1000))

    act(() => result.current.update({ capacity: 4, burst: 8 }))

    expect(result.current.playing).toBe(false)
    expect(result.current.snapshot.step).toBeNull()
    expect(result.current.snapshot.tokens).toBe(4)
    expect(result.current.snapshot.remaining).toBe(8)
  })
})
