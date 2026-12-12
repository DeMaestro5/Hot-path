import { HeroBackdrop } from '@/components/HeroBackdrop'
import { HeroCopy } from '@/components/HeroCopy'
import { NavBar } from '@/components/NavBar'
import { PathScene } from '@/components/PathScene'
import { RequestTicker } from '@/components/RequestTicker'
import { StopLegend } from '@/components/StopLegend'
import { prefersReducedMotion } from '@/design/motion'

// Placeholder targets until the spine and labs exist: scroll to a section with this id if it is on the page.
function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export function HeroPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-bg text-text">
      <HeroBackdrop />
      <NavBar />

      <main className="relative mx-auto flex w-full max-w-[1312px] flex-1 flex-wrap items-center gap-x-12 gap-y-6 px-5 pt-6 pb-10 md:px-16">
        <HeroCopy
          className="min-w-0 flex-[1_1_440px]"
          onSend={() => scrollToId('path')}
          onBrowse={() => scrollToId('labs')}
        />

        <section aria-label="The request path" className="flex min-w-0 flex-[1.25_1_520px] flex-col gap-3">
          <div className="hidden md:block">
            <PathScene />
          </div>
          <StopLegend />
        </section>
      </main>

      <RequestTicker />
    </div>
  )
}
