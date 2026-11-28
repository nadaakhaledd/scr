import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { pageMeta } from '../../data/navigation'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

export default function AppShell() {
  const location = useLocation()
  const desktop = useMediaQuery('(min-width: 1024px)')
  const [open, setOpen] = useState(false)
  const [menuPath, setMenuPath] = useState(location.pathname)
  const [trackedDesktop, setTrackedDesktop] = useState(desktop)
  const page = pageMeta(location.pathname)

  if (location.pathname !== menuPath) {
    setMenuPath(location.pathname)
    setOpen(false)
  }

  if (desktop !== trackedDesktop) {
    setTrackedDesktop(desktop)
    if (desktop) setOpen(false)
  }

  const menuOpen = open && !desktop

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    document.title = `${page.label} · Smart Crop Recommendation System`
  }, [page.label])

  return (
    <div className="min-h-svh bg-cream text-ink bg-[radial-gradient(rgba(27,67,50,0.045)_0.7px,transparent_0.7px)] bg-[length:18px_18px] lg:grid lg:grid-cols-[17.75rem_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-canopy focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>
      <Sidebar open={menuOpen} onClose={() => setOpen(false)} />
      <div className="min-w-0">
        <TopBar open={menuOpen} onMenu={() => setOpen(true)} />
        <main id="main" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div key={location.pathname} className="animate-rise mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
        <footer className="px-4 pb-8 text-center text-xs text-soil sm:px-6 lg:px-8">
          Smart Crop Recommendation System · Front end prepared for a Python Flask model service
        </footer>
      </div>
    </div>
  )
}
