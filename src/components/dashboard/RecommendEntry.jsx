import { ArrowRight } from 'lucide-react'
import { FEATURES } from '../../data/features'
import { ButtonLink } from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'

export default function RecommendEntry() {
  return (
    <section className="rounded-[28px] border border-beige bg-paper p-6 shadow-[0_18px_40px_-30px_rgba(16,38,31,0.55)] sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <SectionHeading
            eyebrow="Crop recommendation"
            title="The form is ready. The model is not in the browser."
            description="Enter the seven measurements on the next screen. If Flask is offline, you will see an error instead of a guessed crop."
          />
          <ButtonLink to="/recommend" className="mt-6">
            Start a recommendation
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <li key={feature.key} className="flex items-center gap-3 rounded-2xl bg-cream px-3 py-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-paper text-leaf">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-ink">
                    {feature.label}
                    <span className="ml-1 font-normal text-soil">({feature.symbol})</span>
                  </span>
                  <span className="block text-xs text-soil">{feature.unit || 'pH scale, 0–14'}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
