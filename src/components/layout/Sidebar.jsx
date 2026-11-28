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
          className="fixed inset-0 z-30 bg-forest/50 lg:hidden"
          aria-label="Close navigation"
          onClick={onClose}
        />
      ) : null}
      <aside
        id="app-sidebar"
        className={`flex h-svh w-[17.75rem] flex-col overflow-y-auto bg-forest text-mist transition-transform duration-300 max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-40 lg:sticky lg:top-0 ${
          open ? 'translate-x-0' : 'max-lg:-translate-x-full'
        }`}
        aria-hidden={hiddenFromAccess}
        inert={hiddenFromAccess}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(149,213,178,0.18),transparent_52%)]" />
        <div className="relative flex items-center justify-between gap-3 px-5 pt-6">
          <Link to="/" onClick={onClose} className="flex min-w-0 items-center gap-3 rounded-2xl">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mint text-forest">
              <Sprout size={22} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg leading-tight text-white">Smart Crop</span>
              <span className="block text-xs tracking-wide text-mint">Recommendation System</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-xl text-white hover:bg-white/10 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="relative mt-8 flex flex-1 flex-col gap-1 px-3" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-3 py-3 transition ${
                    isActive ? 'bg-white/10 text-white' : 'text-mist/90 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span className="grid size-9 place-items-center rounded-xl bg-white/5 text-mint group-aria-[current=page]:bg-mint group-aria-[current=page]:text-forest">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block text-xs text-white/60">{item.caption}</span>
                </span>
              </NavLink>
            )
          })}
        </nav>

        <div className="relative m-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-mint uppercase">Prediction API</p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Crop names come from Flask. This screen never chooses one on its own.
          </p>
          <div className="mt-3">
            <ApiStatusPill tone="dark" />
          </div>
        </div>
      </aside>
    </>
  )
}
