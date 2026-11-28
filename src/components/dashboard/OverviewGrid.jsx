import { Beaker, CloudSun, Sprout } from 'lucide-react'
import IconBadge from '../ui/IconBadge'
import SectionHeading from '../ui/SectionHeading'

const POINTS = [
  {
    icon: Sprout,
    title: 'Soil nutrients',
    text: 'Nitrogen, phosphorus, and potassium describe fertility. Each value is entered in kilograms per hectare, the unit a soil test usually reports.',
  },
  {
    icon: Beaker,
    title: 'Soil reaction',
    text: 'pH shows whether the soil is acidic or alkaline. That single number changes how much of each nutrient a crop can actually use.',
  },
  {
    icon: CloudSun,
    title: 'Field weather',
    text: 'Temperature, humidity, and rainfall describe the season the crop has to live through. They travel with the soil readings in one request.',
  },
]

export default function OverviewGrid() {
  return (
    <section>
      <SectionHeading
        eyebrow="Project overview"
        title="What the model will be asked to read."
        description="The browser collects and checks seven measurements. The crop decision stays on the Flask service, where the trained model will run."
      />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {POINTS.map((point, index) => (
          <article
            key={point.title}
            className="animate-rise rounded-3xl border border-beige bg-paper p-5 shadow-[0_18px_40px_-30px_rgba(16,38,31,0.55)]"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-center justify-between gap-3">
              <IconBadge icon={point.icon} />
              <span className="font-display text-2xl text-beige">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-4 text-xl text-canopy">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-soil">{point.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
