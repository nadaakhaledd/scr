import { RotateCcw } from 'lucide-react'
import { useApiStatus } from '../../hooks/useApiStatus'

const COPY = {
  checking: 'Checking API',
  online: 'API connected',
  offline: 'API offline',
}

export default function ApiStatusPill() {
  const { status, refresh } = useApiStatus()
  const dot = status === 'online' ? 'bg-sprout' : status === 'checking' ? 'bg-beige' : 'bg-clay'

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-beige bg-paper py-1 pr-1 pl-3 text-sm font-medium text-soil">
      <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
      <span>{COPY[status]}</span>
      <button
        type="button"
        onClick={refresh}
        disabled={status === 'checking'}
        className="grid size-9 place-items-center rounded-full text-leaf transition-colors hover:bg-mist disabled:opacity-50"
        aria-label="Check the prediction service again"
      >
        <RotateCcw size={14} className={status === 'checking' ? 'animate-spin' : ''} />
      </button>
    </div>
  )
}
