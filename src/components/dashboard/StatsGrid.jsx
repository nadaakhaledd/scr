import { CloudSun, Layers, Sprout, Wheat } from 'lucide-react'
import { CROP_COUNT } from '../../data/crops'
import { FEATURES } from '../../data/features'
import SectionHeading from '../ui/SectionHeading'

const nutrientCount = FEATURES.filter((feature) => ['N', 'P', 'K'].includes(feature.key)).length
const weatherCount = FEATURES.filter((feature) => feature.group === 'weather').length

const STATS = [
  {
    icon: Layers,
    value: FEATURES.length,
    label: 'Field measurements',
    detail: 'Nitrogen, phosphorus, potassium, pH, temperature, humidity, and rainfall.',
  },
  {
    icon: Sprout,
    value: nutrientCount,
    label: 'Soil nutrients',
    detail: 'Macronutrients recorded in kilograms per hectare.',
  },
  {
    icon: CloudSun,
    value: weatherCount,
    label: 'Weather signals',
    detail: 'Temperature in °C, relative humidity, and rainfall in millimetres.',
  },
  {
    icon: Wheat,
    value: CROP_COUNT,
    label: 'Reference profiles',
    detail: 'Illustrations ready for a crop name the API actually returns.',
  },
]

export default function StatsGrid() {
  return (
    <section>
      <SectionHeading
        eyebrow="Agricultural statistics"
        title="The scope of this system."
        description="These counts describe the form and the reference catalog. They are not live sensor readings from a farm."
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat, index) => {
          const Icon = stat.icon
          return (
            <article
              key={stat.label}
              className="animate-rise rounded-3xl border border-beige bg-paper p-5 shadow-[0_18px_40px_-30px_rgba(16,38,31,0.55)] transition duration-200 hover:-translate-y-0.5"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <span className="grid size-10 place-items-center rounded-xl bg-mist text-leaf">
                <Icon size={18} aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-4xl text-canopy">{stat.value}</p>
              <h3 className="mt-1 text-lg text-ink">{stat.label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-soil">{stat.detail}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
