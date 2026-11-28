import { ArrowRight, CloudSun, Droplets, Sprout } from 'lucide-react'
import FieldScene from '../art/FieldScene'
import { ButtonLink } from '../ui/Button'

const NOTES = [
  { icon: Sprout, label: 'Soil nutrients' },
  { icon: Droplets, label: 'Soil pH' },
  { icon: CloudSun, label: 'Field weather' },
]

export default function WelcomeBanner() {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-canopy text-cream shadow-[0_24px_50px_-32px_rgba(16,38,31,0.9)]">
      <div className="absolute -top-16 -left-10 size-56 rounded-full bg-leaf/40" aria-hidden="true" />
      <div className="absolute right-0 bottom-0 size-72 rounded-full bg-forest/50" aria-hidden="true" />
      <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-mint uppercase">
            Smart Crop Recommendation System
          </p>
          <h1 className="mt-3 max-w-xl text-4xl text-white sm:text-5xl">
            Recommend a crop from the soil and the season.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
            Record nitrogen, phosphorus, potassium, pH, temperature, humidity, and rainfall. This
            dashboard checks every value, then asks a Python Flask service which crop fits. Until
            that service answers, the result panel stays empty.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {NOTES.map((note) => {
              const Icon = note.icon
              return (
                <li
                  key={note.label}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-mist"
                >
                  <Icon size={15} aria-hidden="true" />
                  {note.label}
                </li>
              )
            })}
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/recommend" variant="light">
              Open recommendation form
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/about" variant="ghost">
              Read the project brief
            </ButtonLink>
          </div>
        </div>
        <div className="animate-float">
          <FieldScene className="w-full" />
        </div>
      </div>
    </section>
  )
}
