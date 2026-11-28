const TONES = {
  mint: 'bg-mist text-leaf',
  forest: 'bg-canopy text-mist',
  sand: 'bg-sand text-canopy',
  paper: 'bg-paper text-leaf',
}

export default function IconBadge({ icon: Icon, tone = 'mint', className = '' }) {
  return (
    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${TONES[tone]} ${className}`}>
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
    </span>
  )
}
