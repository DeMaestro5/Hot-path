import { useEffect } from 'react'
import { startSmoothScroll } from '@/design/scroll'

export function useSmoothScroll() {
  useEffect(() => startSmoothScroll(), [])
}
