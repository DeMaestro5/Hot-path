import { BrowserRouter } from 'react-router-dom'
import { StopCard } from '@/components/StopCard'
import { StopPreview } from '@/components/StopPreview'
import { spineStops } from '@/lib/spine'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg p-8 pl-24 text-text">
        <div className="mx-auto flex max-w-[1060px] flex-col gap-4">
          {spineStops.map((s) => (
            <StopCard key={s.id} stop={s} preview={<StopPreview preview={s.preview} />} />
          ))}
        </div>
      </div>
    </BrowserRouter>
  )
}
