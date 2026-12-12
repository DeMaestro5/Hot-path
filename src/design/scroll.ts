import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { prefersReducedMotion } from '@/design/motion'

gsap.registerPlugin(ScrollTrigger)

// The one smooth-scroll engine for the whole site. null means "not running" (reduced motion, or before start).
let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {}

  const instance = new Lenis({ anchors: true })
  lenis = instance

  // Tell ScrollTrigger whenever Lenis moves the page, so scroll-linked animations stay in step.
  instance.on('scroll', ScrollTrigger.update)

  // One clock for everything: GSAP's ticker drives Lenis. It gives seconds, Lenis wants milliseconds.
  const tick = (time: number) => instance.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    instance.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el)
  else el.scrollIntoView({ behavior: 'auto' })
}
