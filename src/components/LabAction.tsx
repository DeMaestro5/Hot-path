import { Link } from 'react-router-dom'
import type { LabStatus } from '@/lib/spine'

type LabActionProps = {
  status: LabStatus
  slug?: string
  soonLabel?: string
}

export function LabAction({ status, slug, soonLabel = 'Coming soon' }: LabActionProps) {
  if (status === 'ready' && slug) {
    return (
      <Link
        to={`/labs/${slug}`}
        className="text-sm font-medium text-amber underline-offset-4 transition-colors duration-(--duration-quick) hover:underline"
      >
        Open lab →
      </Link>
    )
  }

  return <span className="text-sm font-medium text-muted">{soonLabel}</span>
}
