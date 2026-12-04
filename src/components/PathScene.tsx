import './PathScene.css'
import { stops } from '@/lib/stops'

export function PathScene() {
  return (
    <div
      className="path-stage"
      role="img"
      aria-label="A request travels through six stops: edge, limiter, auth, handler, cache and Postgres."
    >
      <div className="path-plane">
        <div className="path-line" />

        {stops.map((stop) => (
          <div key={stop.id} className="slab" data-tone={stop.tone}>
            {stop.id}
          </div>
        ))}

        <div className="path-track">
          <div className="packet" />
        </div>
      </div>
    </div>
  )
}
