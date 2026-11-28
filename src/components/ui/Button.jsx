import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-canopy text-cream shadow-[0_12px_28px_-16px_rgba(16,38,31,0.85)] hover:bg-forest',
  secondary: 'border border-beige bg-paper text-canopy hover:border-mint hover:bg-sand',
  light: 'bg-paper text-canopy shadow-[0_12px_28px_-16px_rgba(16,38,31,0.45)] hover:bg-sand',
  ghost: 'border border-white/20 bg-transparent text-cream hover:bg-white/10',
  quiet: 'text-canopy hover:bg-mist',
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sprout disabled:cursor-not-allowed disabled:opacity-60'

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
