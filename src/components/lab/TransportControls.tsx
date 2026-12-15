import type { ButtonHTMLAttributes } from 'react'

type TransportControlsProps = {
  playing: boolean
  onPlay: () => void
  onPause: () => void
  onStep: () => void
  onReset: () => void
}

function TransportButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className="h-10 flex-1 cursor-pointer rounded-lg border border-border-strong bg-transparent font-sans text-sm text-text transition-colors duration-(--duration-quick) hover:bg-panel-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
      {...props}
    />
  )
}

export function TransportControls({ playing, onPlay, onPause, onStep, onReset }: TransportControlsProps) {
  return (
    <div role="group" aria-label="Playback" className="flex gap-2">
      <TransportButton onClick={onPlay} disabled={playing}>
        Play
      </TransportButton>
      <TransportButton onClick={onPause} disabled={!playing}>
        Pause
      </TransportButton>
      <TransportButton onClick={onStep}>Step</TransportButton>
      <TransportButton onClick={onReset}>Reset</TransportButton>
    </div>
  )
}
