import { CircleCheck } from 'lucide-react'
import { GENERIC_PALETTE } from '../../data/crops'
import { FEATURES } from '../../data/features'
import { useLocale } from '../../i18n/locale'
import { API_BASE_URL, PREDICT_PATH } from '../../services/predict'
import CropArtwork from '../art/CropArtwork'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ResultPanel({ status, result, errorMessage, errorCode }) {
  if (status === 'success' && result) {
    return (
      <div id="recommendation-result" aria-live="polite">
        <SuccessResult result={result} />
      </div>
    )
  }

  if (status !== 'error') return null

  return <ErrorResult errorCode={errorCode} errorMessage={errorMessage} />
}

function ErrorResult({ errorCode, errorMessage }) {
  const { t } = useLocale()
  const code = errorCode || 'API_ERROR'
  const title = t(`errors.title.${code}`)
  const detail = code === 'REJECTED' && errorMessage ? errorMessage : t(`errors.${code}`)

  return (
    <Card id="recommendation-result" aria-live="polite">
      <CardHeader className="border-b">
        <CardDescription>{t('result.result')}</CardDescription>
        <CardTitle className="text-lg">{t('result.recommendation')}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4">
          <h3 className="text-sm font-medium text-destructive">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
        </div>
        <p className="text-sm text-muted-foreground">
          {t('result.noSubstitute', { url: `${API_BASE_URL}${PREDICT_PATH}` })}
        </p>
      </CardContent>
    </Card>
  )
}

function SuccessResult({ result }) {
  const { locale, t, raw } = useLocale()
  const profile = result.profile
  const palette = profile?.palette || GENERIC_PALETTE
  const motif = profile?.motif || 'grain'
  const cropCopy = profile ? raw(`crops.${profile.id}`) : null
  const cropName = cropCopy?.[0] || result.cropName
  const description = result.description || cropCopy?.[1] || t('result.missingProfile')
  const descriptionLabel = result.description ? t('result.fromService') : profile ? t('result.reference') : ''
  const submitted = new Date(result.submittedAt).toLocaleString(locale === 'ar' ? 'ar' : 'en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <div className="grid items-start md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 p-4">
        <div className="overflow-hidden rounded-lg">
          <CropArtwork
            motif={motif}
            palette={palette}
            label={cropName}
            className="block aspect-[360/220] h-auto w-full"
          />
        </div>
        <div className="grid gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{t('result.recommended')}</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight">{cropName}</h3>
            {profile ? (
              <p className="mt-1 text-sm text-muted-foreground">
                <span className="italic">{profile.binomial}</span>
                <span className="mx-2">/</span>
                {t(`family.${profile.family}`)}
              </p>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">{t('result.returnedAs', { name: result.rawName })}</p>
            )}
          </div>

          {result.confidence != null ? (
            <p className="flex items-center gap-2 text-sm">
              <CircleCheck aria-hidden="true" />
              {t('result.confidence', { value: result.confidence })}
            </p>
          ) : null}

          <div>
            {descriptionLabel ? <p className="text-sm font-medium">{descriptionLabel}</p> : null}
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>

      <div className="grid min-w-0 content-start gap-4 p-4">
        <dl className="grid grid-cols-2 gap-2">
          {FEATURES.map((feature) => (
            <div key={feature.key} className="rounded-lg bg-muted px-3 py-2">
              <dt className="text-xs text-muted-foreground">{t(`features.${feature.key}.label`)}</dt>
              <dd className="text-sm font-medium tabular-nums">
                {result.payload[feature.apiKey]}
                {t(`features.${feature.key}.unit`) ? ` ${t(`features.${feature.key}.unit`)}` : ''}
              </dd>
            </div>
          ))}
        </dl>

        <details className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
          <summary className="cursor-pointer font-medium text-foreground">
            {t('result.payload', { url: `${API_BASE_URL}${PREDICT_PATH}` })}
          </summary>
          <pre className="mt-2 overflow-x-auto font-mono text-xs leading-relaxed">
            {JSON.stringify(result.payload, null, 2)}
          </pre>
        </details>

        <p className="text-xs text-muted-foreground">{t('result.received', { time: submitted })}</p>
      </div>
    </div>
  )
}
