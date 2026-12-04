type Props = { tag: string; message: string; tone?: 'coral' | 'teal' }

export function StatusLine({ tag, message, tone = 'coral' }: Props) {
  const look =
    tone === 'coral' ? 'border-coral/35 bg-coral/10 text-coral' : 'border-teal/35 bg-teal/10 text-teal'
  return (
    <div
      role="status"
      className={`flex items-center gap-2.5 rounded-tile border px-4 py-3 font-mono text-[13px] ${look}`}
    >
      <span>{tag}</span>
      <span className="text-text">{message}</span>
    </div>
  )
}
