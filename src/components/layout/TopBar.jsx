import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { pageMeta } from '../../data/navigation'
import ApiStatusPill from './ApiStatusPill'

export default function TopBar({ open, onMenu }) {
  const { pathname } = useLocation()
  const page = pageMeta(pathname)

  return (
    <header className="sticky top-0 z-20 border-b border-beige bg-cream/90 pt-[env(safe-area-inset-top)] backdrop-blur-md lg:hidden">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-10">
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
        <p className="min-w-0 flex-1 truncate text-base font-medium text-ink lg:hidden">{page.label}</p>
        <div className="ml-auto">
          <ApiStatusPill />
        </div>
      </div>
    </header>
  )
}
