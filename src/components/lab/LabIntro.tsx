type LabIntroProps = {
  title: string
  description: string
}

export function LabIntro({ title, description }: LabIntroProps) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-display text-4xl font-semibold tracking-[-0.02em]">{title}</h1>
      <p className="max-w-[760px] text-base leading-[1.55] text-muted">{description}</p>
    </div>
  )
}
