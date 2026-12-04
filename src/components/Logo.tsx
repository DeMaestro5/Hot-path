export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className="flex size-[22px] items-center justify-center rounded-full border-2 border-amber"
      >
        <span className="size-1.5 rounded-full bg-amber" />
      </span>
      <span className="font-display text-lg font-semibold tracking-[0.14] uppercase">Hot Path</span>
    </div>
  )
}
