import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'
import '@/design/scroll'

gsap.registerPlugin(useGSAP)

// Sets data-reached="true" on the element once its centre has passed the 60% line of the screen
// (the same line the rail's packet follows), and "false" while it is still below it.
// Without motion (or before this runs) the attribute is absent, so the element simply looks lit.
export function useReached(ref: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        el.dataset.reached = 'false'

        const mark = (reached: boolean) => {
          el.dataset.reached = String(reached)
        }

        ScrollTrigger.create({
          trigger: el,
          start: 'center 60%',
          end: 'max',
          onEnter: () => mark(true),
          onLeave: () => mark(true), // scrolled all the way to the end: still reached
          onEnterBack: () => mark(true),
          onLeaveBack: () => mark(false),
          onRefresh: (self) => mark(self.progress > 0), // page loaded or resized part-way down
        })

        return () => {
          delete el.dataset.reached
        }
      })

      return () => mm.revert()
    },
    { scope: ref },
  )
}
