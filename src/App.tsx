import { Button } from './components/ui/Button'

export default function App() {
  return (
    <div className="flex gap-3 p-8">
      <Button>Send the request →</Button>
      <Button variant="secondary">Browse the labs</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}
