import { HeroBackdrop } from './components/HeroBackdrop'
import { HeroCopy } from './components/HeroCopy'
import { NavBar } from './components/NavBar'
import { PathScene } from './components/PathScene'

export default function App() {
  return (
    <div className="flex-col gap-3 p-8">
      <div className="relative min-h-screen overflow-hidden bg-bg text-text">
        <HeroBackdrop />
        <NavBar />
        <main className="relative mx-auto max-w-[1312px] px-5 py-6 md:px-16">
          <HeroCopy className="max-w-[640px]" />
        </main>
        <main className="relative mx-auto max-w-[1312px] px-5 py-6 md:px-16">
          <div className="ml-auto max-w-[760px]">
            <PathScene />
          </div>
        </main>
      </div>
    </div>
  )
}
