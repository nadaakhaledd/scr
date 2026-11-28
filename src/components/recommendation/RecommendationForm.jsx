import { LoaderCircle, RotateCcw, TriangleExclamationPoint } from 'lucide-react'
import { FEATURES, FEATURE_GROUPS, getFeature } from '../../data/features'
import Button from '../ui/Button'
import FeatureField from './FeatureField'

export default function RecommendationForm({
  values,
  errors,
  attempted,
  status,
  completedCount,
  handleChange,
  handleBlur,
  handleSubmit,
  clearAll,
}) {
  const loading = status === 'loading'
  const errorCount = Object.keys(errors).length
  const progress = Math.round((completedCount / FEATURES.length) * 100)

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={loading}
      className="rounded-[28px] border border-beige bg-paper p-5 shadow-[0_18px_40px_-30px_rgba(16,38,31,0.55)] sm:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl text-canopy">Field measurements</h2>
          <p className="mt-1 text-sm text-soil">All seven values are required. Units sit inside each field.</p>
        </div>
        <p className="text-sm font-medium text-leaf">
          {completedCount} of {FEATURES.length} entered
        </p>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-sand" aria-hidden="true">
        <div className="h-full rounded-full bg-sprout transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <p className="sr-only">Form progress: {completedCount} of {FEATURES.length} fields have a value.</p>

      {attempted && errorCount > 0 ? (
        <div className="mt-5 flex gap-3 rounded-2xl border border-clay/20 bg-[#F8F1EC] px-4 py-3 text-sm text-clay" role="alert">
          <TriangleExclamationPoint className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
          <p>Review the highlighted measurements before requesting a recommendation.</p>
        </div>
      ) : null}

      <div className="mt-6 space-y-7">
        {FEATURE_GROUPS.map((group) => (
          <fieldset key={group.id} className="space-y-4">
            <legend className="text-xl text-canopy">{group.title}</legend>
            <p className="-mt-2 text-sm text-soil">{group.description}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.keys.map((key) => (
                <FeatureField
                  key={key}
                  feature={getFeature(key)}
                  value={values[key]}
                  error={errors[key]}
                  disabled={loading}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-sand pt-5 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" onClick={clearAll} disabled={loading}>
          <RotateCcw size={16} aria-hidden="true" />
          Clear all
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : null}
          {loading ? 'Contacting prediction service…' : 'Get recommendation'}
        </Button>
      </div>
    </form>
  )
}
