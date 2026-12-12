import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import '@/design/scroll'

gsap.registerPlugin(useGSAP)

export function SpineRail() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-packet]', { opacity: 1 })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: true,
          },
        })
        tl.fromTo('[data-fill]', { scaleY: 0 }, { scaleY: 1 }, 0)
        tl.fromTo('[data-packet]', { y: 0 }, { y: () => el.offsetHeight }, 0)
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden className="absolute top-5 bottom-5 left-[17px] w-0.5">
      <div className="absolute inset-0 bg-amber/20" />
      <div
        data-fill
        className="absolute inset-0 origin-top bg-amber shadow-[0_0_16px_color-mix(in_srgb,var(--color-amber)_50%,transparent)]"
      />
      <div
        data-packet
        className="absolute top-0 left-1/2 -mt-[7px] -ml-[7px] size-3.5 rounded-full bg-amber opacity-0 shadow-[0_0_14px_4px_color-mix(in_srgb,var(--color-amber)_60%,transparent)]"
      />
    </div>
  )
}
