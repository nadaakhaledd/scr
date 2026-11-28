import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-canopy text-cream hover:bg-forest',
  secondary: 'border border-beige bg-paper text-canopy hover:bg-sand',
  light: 'bg-paper text-canopy hover:bg-sand',
  ghost: 'border border-white/25 bg-transparent text-cream hover:bg-white/10',
  quiet: 'text-canopy hover:bg-mist',
}

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100'

export default function Button({ variant = 'primary', className = '', type = 'button', children, ...props }) {
  return (
    <button type={type} className={`${BASE} ${VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({ to, variant = 'primary', className = '', children }) {
  return (
    <Link to={to} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
    </Link>
  )
}
