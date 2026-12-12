import { requests, statusClass } from '@/lib/requests'

function Rows({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 list-none gap-10 p-0 pr-10">
      {requests.map((r) => (
        <li key={`${r.method}${r.path}`}>
          {r.method} {r.path}
          <span className={`ml-2 ${statusClass(r.status)}`}>{r.status}</span>
          <span className="ml-2">{r.detail}</span>
        </li>
      ))}
    </ul>
  )
}

export function RequestTicker() {
  return (
    <footer
      aria-label="Recent requests"
      className="relative overflow-hidden border-t border-white/8 bg-bg/70 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] py-4 font-mono text-xs whitespace-nowrap text-muted"
    >
      <div className="flex w-max animate-ticker hover:[animation-play-state:paused] motion-reduce:animate-none">
        <Rows />
        <Rows hidden />
      </div>
    </footer>
  )
}
