import { CodePanel } from '@/components/lab/CodePanel'
import { IncomingQueue } from '@/labs/rate-limiter/IncomingQueue'
import { OutcomeGrid } from '@/labs/rate-limiter/OutcomeGrid'
import source from '@/labs/rate-limiter/tokenBucket.ts?raw'

export function LabPage() {
  return (
    <div className="flex min-h-screen flex-col gap-6 bg-bg p-8 text-text">
      <div className="flex h-[300px] rounded-2xl border border-border bg-panel">
        <IncomingQueue remaining={25} />
        <div className="w-[280px] border-x border-border" />
        <div className="flex flex-1 flex-col justify-center gap-5 px-7">
          <OutcomeGrid kind="allowed" count={17} />
          <OutcomeGrid kind="blocked" count={8} />
        </div>
      </div>
      <div className="flex h-[360px] flex-col">
        <CodePanel
          fileName="tokenBucket.ts"
          source={source}
          active={{ line: 7, label: 'refill the bucket' }}
        />
      </div>
    </div>
  )
}
