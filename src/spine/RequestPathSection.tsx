import { ChapterCard } from '@/components/ChapterCard'
import { ChapterHeading } from '@/components/ChapterHeading'
import { SpineRail } from '@/components/SpineRail'
import { StopCard } from '@/components/StopCard'
import { StopPreview } from '@/components/StopPreview'
import { chapterCards, spineStops } from '@/lib/spine'

export function RequestPathSection() {
  return (
    <section
      id="path"
      className="relative bg-bg bg-[radial-gradient(800px_500px_at_20%_8%,color-mix(in_srgb,var(--color-amber)_8%,transparent),transparent_60%)] text-text"
    >
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-12 px-5 pt-20 pb-20 md:px-16">
        <ChapterHeading
          eyebrow="Chapter 1 · The request path"
          title="Six stops. One packet."
          description="Every request your API serves passes through the same gauntlet. Pick a stop to open its lab, or scroll and let the packet carry you down."
        />

        <div
          aria-label="Stops on the request path"
          role="group"
          className="relative flex flex-col gap-4 pl-14"
        >
          <SpineRail />
          {spineStops.map((stop) => (
            <StopCard key={stop.id} stop={stop} preview={<StopPreview preview={stop.preview} />} />
          ))}
        </div>
        <div id="labs" role="group" aria-label="More chapters" className="flex flex-wrap gap-4">
          {chapterCards.map((card) => (
            <ChapterCard key={card.eyebrow} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
