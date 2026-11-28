export default function SectionHeading({ eyebrow, title, description, as = 'h2' }) {
  const Title = as
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">{eyebrow}</p>
      ) : null}
      <Title className={`${eyebrow ? 'mt-2' : ''} text-3xl text-canopy sm:text-4xl`}>{title}</Title>
      {description ? <p className="mt-3 text-sm leading-relaxed text-soil sm:text-base">{description}</p> : null}
    </div>
  )
}
