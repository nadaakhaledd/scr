import { Sprout, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../../data/navigation'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import ApiStatusPill from './ApiStatusPill'

export default function Sidebar({ open, onClose }) {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const hiddenFromAccess = !desktop && !open

  return (
    <>
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-ink/40 lg:hidden"
          aria-label="Close navigation"
          onClick={onClose}
        />
      ) : null}
      <aside
        id="app-sidebar"
        className={`flex h-svh w-[15.5rem] flex-col overflow-y-auto border-r border-beige bg-paper transition-transform duration-200 ease-out max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-40 lg:sticky lg:top-0 ${
          open ? 'translate-x-0' : 'max-lg:-translate-x-full'
        }`}
        aria-hidden={hiddenFromAccess}
        inert={hiddenFromAccess}
      >
        <div className="flex items-center justify-between gap-3 px-4 pt-5">
          <Link to="/" onClick={onClose} className="flex min-w-0 items-center gap-3 rounded-xl">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-canopy text-cream">
              <Sprout size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg leading-tight text-canopy">Smart Crop</span>
              <span className="block text-sm text-soil">Recommendation</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-xl text-canopy hover:bg-sand lg:hidden"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-1 px-3" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${
                    isActive ? 'bg-mist text-canopy' : 'text-ink hover:bg-sand'
                  }`
                }
              >
                <Icon size={18} aria-hidden="true" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="m-3 rounded-xl border border-beige bg-sand p-3">
          <p className="text-sm leading-relaxed text-soil">
            Crop names come from Flask. This screen never chooses one on its own.
          </p>
          <div className="mt-3">
            <ApiStatusPill />
          </div>
        </div>
      </aside>
    </>
  )
}
