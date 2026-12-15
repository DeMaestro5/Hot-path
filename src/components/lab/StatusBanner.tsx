type Tone = 'teal' | 'coral' | 'muted'

type StatusBannerProps = {
  code: string // "429"
  message: string // "slow down, champ"
  tone: Tone
}

const bannerTone: Record<Tone, string> = {
  teal: 'border-teal/35 bg-teal/8 text-teal',
  coral: 'border-coral/35 bg-coral/8 text-coral',
  muted: 'border-border bg-transparent text-muted',
}

export function StatusBanner({ code, message, tone }: StatusBannerProps) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-tile border px-4 py-3 font-mono text-[13px] transition-colors duration-(--duration-quick) ${bannerTone[tone]}`}
    >
      <span>{code}</span>
      <span className="text-text">{message}</span>
    </div>
  )
}
