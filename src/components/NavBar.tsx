import { Logo } from '@/components/Logo'
import { useScrolled } from '@/hooks/useScrolled'

const links = [
  { href: '#path', label: 'Request path' },
  { href: '#node', label: 'Node internals' },
  { href: '#systems', label: 'Systems' },
  { href: '#about', label: 'About' },
]

type NavBarProps = {
  activeHref?: string
  compact?: boolean
}

export function NavBar({ activeHref, compact = false }: NavBarProps) {
  const scrolled = useScrolled()

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-(--nav-h) items-center border-b px-5 transition-colors duration-(--duration-medium) md:px-16 ${
        scrolled ? 'border-border bg-bg/75 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="flex flex-1 items-center">
        <Logo />
      </div>

      <nav aria-label="Main" className="hidden gap-8 md:flex">
        {links.map(({ href, label }) => {
          const active = href === activeHref
          return (
            <a
              key={href}
              href={href}
              aria-current={active ? 'location' : undefined}
              className={`font-mono text-xs tracking-[0.1em] uppercase transition-colors duration-(--duration-quick) hover:text-text ${
                active ? 'text-text' : 'text-muted'
              }`}
            >
              {label}
            </a>
          )
        })}
      </nav>

      <div
        aria-hidden={compact}
        className={`flex items-center justify-end overflow-hidden transition-[flex-grow,opacity] duration-(--duration-medium) ease-(--ease-out) ${
          compact ? 'flex-[0_1_0%] opacity-0' : 'flex-1 opacity-100'
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-xs whitespace-nowrap text-muted">
          <span
            aria-hidden
            className="size-2 animate-pulse-soft rounded-full bg-teal motion-reduce:animate-none"
          />
          <span>200 OK</span>
        </div>
      </div>
    </header>
  )
}
