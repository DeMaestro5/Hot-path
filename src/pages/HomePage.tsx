import { NavBar } from '@/components/NavBar'
import { useActiveSection } from '@/hooks/useActiveSection'
import { HeroPage } from '@/spine/HeroPage'
import { RequestPathSection } from '@/spine/RequestPathSection'

// Sections the nav can highlight. Ids that are not on the page yet are skipped.
const sectionIds = ['path', 'node', 'systems', 'about']

export function HomePage() {
  const active = useActiveSection(sectionIds)

  return (
    <>
      <NavBar activeHref={active ? `#${active}` : undefined} compact={active !== null} />
      <HeroPage />
      <RequestPathSection />
    </>
  )
}
