import { Logo } from '@/components/Logo'

const links = [
  { href: '#path', label: 'Request path' },
  { href: '#node', label: 'Node internals' },
  { href: '#systems', label: 'Systems' },
  { href: '#about', label: 'About' },
]

type NavBarProps = {
  activeHref?: string
}

export function NavBar({ activeHref = '#path' }: NavBarProps) {
  return (
    <header className="relative flex items-center justify-between gap-4 px-5 py-5 md:px-16 md:py-7">
      <Logo />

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

      <div className="flex items-center gap-2 font-mono text-xs text-muted">
        <span
          aria-hidden
          className="size-2 animate-pulse-soft rounded-full bg-teal motion-reduce:animate-none"
        />
        <span>200 OK</span>
      </div>
    </header>
  )
}
