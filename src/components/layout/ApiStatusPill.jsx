import { RotateCcw } from 'lucide-react'
import { useApiStatus } from '../../hooks/useApiStatus'

const COPY = {
  checking: 'Checking API',
  online: 'Flask API connected',
  offline: 'Flask API offline',
}

export default function ApiStatusPill({ tone = 'light' }) {
  const { status, refresh } = useApiStatus()
  const dark = tone === 'dark'
  const dot =
    status === 'online' ? 'bg-mint' : status === 'checking' ? 'bg-beige animate-pulse' : 'bg-sand'

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full py-1 pr-1 pl-3 text-xs font-medium ${
        dark ? 'bg-white/10 text-mist' : 'border border-beige bg-paper text-soil'
      }`}
    >
      <span className={`size-2 rounded-full ${dot} ${status === 'online' ? 'animate-pulse' : ''}`} aria-hidden="true" />
      <span>{COPY[status]}</span>
      <button
        type="button"
        onClick={refresh}
        disabled={status === 'checking'}
        className={`grid size-7 place-items-center rounded-full transition disabled:opacity-50 ${
          dark ? 'text-mint hover:bg-white/10' : 'text-leaf hover:bg-mist'
        }`}
        aria-label="Check the prediction service again"
      >
        <RotateCcw size={13} className={status === 'checking' ? 'animate-spin' : ''} />
      </button>
    </div>
  )
}
