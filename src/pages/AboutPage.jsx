import { API_BASE_URL, PREDICT_PATH, HEALTH_PATH } from '../services/predict'
import { FEATURES } from '../data/features'
import SectionHeading from '../components/ui/SectionHeading'

const STEPS = [
  {
    title: 'Measure',
    text: 'A soil test and a weather reading supply nitrogen, phosphorus, potassium, pH, temperature, humidity, and rainfall.',
  },
  {
    title: 'Check',
    text: 'The form rejects empty fields, text, and numbers outside the accepted range before anything is sent.',
  },
  {
    title: 'Ask Flask',
    text: 'A JSON body is posted to the prediction route. The trained model stays on the server.',
  },
  {
    title: 'Show the crop',
    text: 'When the service returns a crop name, this page adds an illustration and a short reference note.',
  },
]

const STACK = ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Lucide', 'Python Flask API']

const EXAMPLE_PAYLOAD = `{
  "N": 90,
  "P": 42,
  "K": 43,
  "temperature": 26.5,
  "humidity": 80,
  "ph": 6.5,
  "rainfall": 110
}`

const EXAMPLE_RESPONSE = `{
  "predicted_crop": "rice"
}`

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] bg-canopy px-6 py-8 text-cream sm:px-8 sm:py-10">
        <p className="text-xs font-semibold tracking-[0.18em] text-mint uppercase">About project</p>
        <h1 className="mt-3 max-w-3xl text-4xl text-white sm:text-5xl">
          Soil and weather go in. Flask names the crop.
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist sm:text-base">
          Smart Crop Recommendation System sends seven measurements to a Python Flask API. A Random
          Forest trained on the crop dataset returns the crop name. This screen does not choose one
          itself.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <article key={step.title} className="rounded-3xl border border-beige bg-paper p-5">
            <p className="font-display text-3xl text-beige">{String(index + 1).padStart(2, '0')}</p>
            <h2 className="mt-3 text-xl text-canopy">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-soil">{step.text}</p>
          </article>
        ))}
      </section>

      <section>
        <SectionHeading
          eyebrow="Inputs"
          title="The seven features the model will see."
          description="Ranges below are the limits enforced by this form. They can be widened later if the trained model accepts a broader set."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <article key={feature.key} className="rounded-3xl border border-beige bg-paper p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-mist text-leaf">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl text-canopy">
                  {feature.label} <span className="text-soil">({feature.symbol})</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-soil">{feature.about}</p>
                <p className="mt-3 text-xs font-semibold tracking-wide text-leaf uppercase">
                  {feature.min}–{feature.max} {feature.unit || 'pH'}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      <section id="api-contract" className="rounded-[28px] border border-beige bg-paper p-6 sm:p-8">
        <SectionHeading
          eyebrow="Future integration"
          title="Contract for the Flask API."
          description={`The form posts these seven measurements to ${API_BASE_URL}${PREDICT_PATH}. Flask returns the crop chosen by the trained Random Forest.`}
        />
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl bg-forest p-4 text-mist">
            <p className="text-xs font-semibold tracking-[0.16em] text-mint uppercase">POST {PREDICT_PATH}</p>
            <p className="mt-2 text-sm text-white/75">Example payload. These numbers are not a recommendation.</p>
            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-cream">{EXAMPLE_PAYLOAD}</pre>
          </article>
          <article className="rounded-2xl bg-cream p-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-leaf uppercase">Expected JSON</p>
            <p className="mt-2 text-sm text-soil">
              <code className="font-mono text-canopy">predicted_crop</code> is the crop name returned by the
              Random Forest at {API_BASE_URL}{PREDICT_PATH}.
            </p>
            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-canopy">{EXAMPLE_RESPONSE}</pre>
            <p className="mt-4 text-sm text-soil">
              Health check: <code className="font-mono text-canopy">GET {HEALTH_PATH}</code> should return{' '}
              <code className="font-mono text-canopy">{'{ "status": "ok" }'}</code>.
            </p>
          </article>
        </div>
      </section>

      <section className="rounded-[28px] border border-beige bg-paper p-6 sm:p-8">
        <h2 className="text-2xl text-canopy">Built with</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {STACK.map((item) => (
            <li key={item} className="rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-canopy">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-soil">
          Reference notes under a successful result come from a local catalog so the card can show an
          illustration. They are labeled as reference notes unless the API sends its own description.
          If the service is offline, the card explains the gap and stops there.
        </p>
      </section>
    </div>
  )
}
