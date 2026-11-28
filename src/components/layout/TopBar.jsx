import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { pageMeta } from '../../data/navigation'
import ApiStatusPill from './ApiStatusPill'

export default function TopBar({ open, onMenu }) {
  const { pathname } = useLocation()
  const page = pageMeta(pathname)

  return (
    <header className="sticky top-0 z-20 border-b border-beige/80 bg-cream/90 backdrop-blur-md">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-beige bg-paper text-canopy lg:hidden"
          aria-expanded={open}
          aria-controls="app-sidebar"
          onClick={onMenu}
        >
          <Menu size={20} />
          <span className="sr-only">Open navigation</span>
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-leaf uppercase">{page.caption}</p>
          <p className="truncate font-display text-xl text-canopy">{page.label}</p>
        </div>
        <div className="hidden sm:block">
          <ApiStatusPill />
        </div>
      </div>
    </header>
  )
}
