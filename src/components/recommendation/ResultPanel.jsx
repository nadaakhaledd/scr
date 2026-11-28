import { CircleCheck, Sprout, TriangleExclamationPoint } from 'lucide-react'
import { GENERIC_PALETTE } from '../../data/crops'
import { FEATURES } from '../../data/features'
import { API_BASE_URL, PREDICT_PATH, predictionErrorTitle } from '../../services/predict'
import CropArtwork from '../art/CropArtwork'
import Button from '../ui/Button'
import SproutLoader from '../ui/SproutLoader'

export default function ResultPanel({ status, result, errorMessage, errorCode, prepareAnother }) {
  return (
    <section
      id="recommendation-result"
      aria-live="polite"
      className="overflow-hidden rounded-[28px] border border-beige bg-paper shadow-[0_18px_40px_-30px_rgba(16,38,31,0.55)]"
    >
      <div className="border-b border-sand px-5 py-4">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-leaf uppercase">Result</p>
        <h2 className="mt-1 text-2xl text-canopy">Recommendation</h2>
      </div>

      {status === 'loading' ? <SproutLoader /> : null}

      {status === 'error' ? (
        <div className="px-5 py-6">
          <div className="rounded-2xl border border-clay/20 bg-[#F8F1EC] p-4">
            <div className="flex items-start gap-3">
              <TriangleExclamationPoint className="mt-0.5 shrink-0 text-clay" size={20} aria-hidden="true" />
              <div>
                <h3 className="text-lg text-clay">{predictionErrorTitle(errorCode)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-soil">{errorMessage}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-soil">
            The browser did not substitute a crop. Check that Flask is running at {API_BASE_URL}{PREDICT_PATH}.
          </p>
        </div>
      ) : null}

      {status === 'success' && result ? <SuccessResult result={result} onAnother={prepareAnother} /> : null}

      {status === 'idle' ? (
        <div className="px-5 py-10 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-mist text-leaf">
            <Sprout size={26} aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-2xl text-canopy">Waiting for a real prediction</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-soil">
            Submit the seven measurements. The crop name, illustration, and description will appear
            here after the Flask service responds.
          </p>
        </div>
      ) : null}
    </section>
  )
}

function SuccessResult({ result, onAnother }) {
  const profile = result.profile
  const palette = profile?.palette || GENERIC_PALETTE
  const motif = profile?.motif || 'grain'
  const description =
    result.description ||
    profile?.summary ||
    'The service returned this crop name. A longer profile is not in the local reference catalog yet.'
  const descriptionLabel = result.description ? 'From the prediction service' : profile ? 'Reference note' : ''
  const submitted = new Date(result.submittedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <div>
      <CropArtwork motif={motif} palette={palette} label={result.cropName} className="h-56 w-full" />
      <div className="space-y-4 px-5 py-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-leaf uppercase">Recommended crop</p>
          <h3 className="mt-1 text-3xl text-canopy">{result.cropName}</h3>
          {profile ? (
            <p className="mt-1 text-sm text-soil">
              <span className="italic">{profile.binomial}</span>
              <span className="mx-2 text-beige">/</span>
              {profile.family}
            </p>
          ) : (
            <p className="mt-1 text-sm text-soil">Returned by the API as “{result.rawName}”.</p>
          )}
        </div>

        {result.confidence != null ? (
          <p className="flex items-center gap-2 text-sm text-canopy">
            <CircleCheck size={16} className="text-leaf" aria-hidden="true" />
            Confidence reported by the API: {result.confidence}%
          </p>
        ) : null}

        <div>
          {descriptionLabel ? (
            <p className="text-[11px] font-semibold tracking-[0.14em] text-soil uppercase">{descriptionLabel}</p>
          ) : null}
          <p className="mt-1 text-sm leading-relaxed text-ink">{description}</p>
        </div>

        <dl className="grid grid-cols-2 gap-2">
          {FEATURES.map((feature) => (
            <div key={feature.key} className="rounded-xl bg-cream px-3 py-2">
              <dt className="text-[11px] text-soil">{feature.label}</dt>
              <dd className="text-sm font-medium text-canopy">
                {result.payload[feature.apiKey]}
                {feature.unit ? ` ${feature.unit}` : ''}
              </dd>
            </div>
          ))}
        </dl>

        <details className="rounded-2xl bg-cream px-3 py-2 text-xs text-soil">
          <summary className="cursor-pointer font-medium text-canopy">Payload sent to {API_BASE_URL}{PREDICT_PATH}</summary>
          <pre className="mt-2 overflow-x-auto font-mono leading-relaxed">{JSON.stringify(result.payload, null, 2)}</pre>
        </details>

        <p className="text-xs text-soil">Received {submitted}</p>
        <Button type="button" onClick={onAnother} className="w-full">
          Make another prediction
        </Button>
      </div>
    </div>
  )
}
