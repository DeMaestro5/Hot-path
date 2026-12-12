type ChapterHeadingProps = {
  eyebrow: string
  title: string
  description: string
}
export function ChapterHeading({ eyebrow, title, description }: ChapterHeadingProps) {
  return (
    <div className="flex max-w-[640px] flex-col gap-3.5">
      <span className="font-mono text-xs tracking-[0.1em] text-amber uppercase">{eyebrow}</span>
      <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
        {title}
      </h2>
      <p className="text-[17px] leading-[1.55] text-muted">{description}</p>
    </div>
  )
}
