import { HeroBackdrop } from './components/HeroBackdrop'
import { NavBar } from './components/NavBar'
import { Button } from './components/ui/Button'

export default function App() {
  return (
    <div className="flex-col gap-3 p-8">
      <div className="relative min-h-screen overflow-hidden bg-bg text-text">
        <HeroBackdrop />
        <NavBar />
        <div className="flex gap-3 p-8">
          <Button>Send the request →</Button>
          <Button variant="secondary">Browse the labs</Button>
          <Button disabled>Disabled</Button>
        </div>
      </div>
    </div>
  )
}
