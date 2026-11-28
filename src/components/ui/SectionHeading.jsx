export default function SectionHeading({ eyebrow, title, description, as = 'h2' }) {
  const Title = as
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="text-sm font-medium text-leaf">{eyebrow}</p> : null}
      <Title className={`${eyebrow ? 'mt-1.5' : ''} text-3xl text-canopy`}>{title}</Title>
      {description ? <p className="mt-2 text-base leading-relaxed text-soil">{description}</p> : null}
    </div>
  )
}
