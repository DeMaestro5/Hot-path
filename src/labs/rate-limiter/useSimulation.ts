import { useEffect, useMemo, useState } from 'react'
import { DEFAULT_CONFIG, runBurst, snapshotAt, type BurstConfig } from './simulation'

export const SPEEDS = [0.5, 1, 2] as const
export type Speed = (typeof SPEEDS)[number]

const STEP_MS = 280 // how long one step stays on screen at 1x

// The part of the config the sliders can change. gapMs stays fixed.
type Tunable = Pick<BurstConfig, 'capacity' | 'refillPerSec' | 'burst'>

export function useSimulation(initial: BurstConfig = DEFAULT_CONFIG) {
  const [config, setConfig] = useState(initial)
  const [index, setIndex] = useState(-1) // which step we are on; -1 = nothing has run yet
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState<Speed>(1)

  // The whole run is worked out once per config. Playing it back is just moving `index`.
  const trace = useMemo(() => runBurst(config), [config])
  const last = trace.steps.length - 1
  const finished = index >= last
  const running = playing && !finished

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setIndex((i) => Math.min(i + 1, last)), STEP_MS / speed)
    return () => clearInterval(id)
  }, [running, speed, last])

  function reset() {
    setPlaying(false)
    setIndex(-1)
  }

  // A different config is a different run, so start over.
  function update(patch: Partial<Tunable>) {
    setConfig((c) => ({ ...c, ...patch }))
    reset()
  }

  function play() {
    if (finished) setIndex(-1) // pressing Play after the end replays from the start
    setPlaying(true)
  }

  function pause() {
    setPlaying(false)
  }

  function step() {
    setPlaying(false)
    setIndex((i) => Math.min(i + 1, last))
  }

  function fire() {
    setIndex(0)
    setPlaying(true)
  }

  return {
    config,
    snapshot: snapshotAt(trace, index),
    playing: running,
    finished,
    speed,
    update,
    setSpeed,
    fire,
    play,
    pause,
    step,
    reset,
  }
}
