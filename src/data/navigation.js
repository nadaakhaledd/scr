import { Info, LayoutDashboard, Sprout } from 'lucide-react'

export const NAV_ITEMS = [
  {
    to: '/',
    label: 'Dashboard',
    caption: 'Field overview',
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: '/recommend',
    label: 'Crop Recommendation',
    caption: 'Soil and weather form',
    icon: Sprout,
  },
  {
    to: '/about',
    label: 'About Project',
    caption: 'Method and API',
    icon: Info,
  },
]

export function pageMeta(pathname) {
  return (
    NAV_ITEMS.find((item) =>
      item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`),
    ) || NAV_ITEMS[0]
  )
}
