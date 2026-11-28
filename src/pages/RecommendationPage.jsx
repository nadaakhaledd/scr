import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import GardenScene from '../components/art/GardenScene'
import AboutDialog from '../components/recommendation/AboutDialog'
import LanguageSelect from '../components/theme/LanguageSelect'
import { useLocale } from '../i18n/locale'
import RecommendationForm from '../components/recommendation/RecommendationForm'
import ResultPanel from '../components/recommendation/ResultPanel'
import { Button } from '@/components/ui/button'
import { FEATURES } from '../data/features'
import { useCropRecommendation } from '../hooks/useCropRecommendation'

export default function RecommendationPage() {
  const { t } = useLocale()
  const recommendation = useCropRecommendation()
  const showingResult = recommendation.status === 'success' && recommendation.result
  const [aboutOpen, setAboutOpen] = useState(false)

  useEffect(() => {
    document.title = t('documentTitle')
  }, [t])

  return (
    <div className="relative min-h-svh bg-background text-foreground">
      {showingResult ? null : <GardenScene />}
      <div
        className={`sticky top-0 z-30 bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-md ${showingResult ? '' : 'border-b'}`}
      >
        {showingResult ? (
          <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-4 py-3 sm:px-6">
            <div className="justify-self-start">
              <Button type="button" variant="secondary" onClick={recommendation.prepareAnother}>
                {t('back')}
              </Button>
            </div>
            <p className="max-w-[50vw] truncate text-center text-sm font-medium sm:max-w-sm">
              {recommendation.result.cropName}
            </p>
            <div className="justify-self-end">
              <Button type="button" onClick={recommendation.clearAll}>
                <Plus data-icon="inline-start" />
                {t('new')}
              </Button>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3 sm:px-6">
            <p className="shrink-0 text-sm font-medium">{t('progress')}</p>
            <div
              className="flex min-w-0 flex-1 items-center gap-1.5"
              role="progressbar"
              aria-label={t('progressLabel')}
              aria-valuemin={0}
              aria-valuemax={FEATURES.length}
              aria-valuenow={recommendation.completedCount}
            >
              {FEATURES.map((feature) => {
                const filled = String(recommendation.values[feature.key] ?? '').trim() !== ''
                return (
                  <span
                    key={feature.key}
                    className={`h-1 min-w-0 flex-1 rounded-full transition-colors duration-200 ${filled ? 'bg-[oklch(0.48_0.12_158)]' : 'bg-border'}`}
                  />
                )
              })}
            </div>
            <p className="shrink-0 text-sm font-medium tabular-nums">
              {t('progressCount', { done: recommendation.completedCount, total: FEATURES.length })}
            </p>
          </div>
        )}
      </div>

      <main id="main" className={`relative z-10 mx-auto max-w-5xl px-4 sm:px-6 ${showingResult ? 'py-4' : 'py-8'}`}>
        {showingResult ? (
          <ResultPanel
            status={recommendation.status}
            result={recommendation.result}
            errorMessage={recommendation.errorMessage}
            errorCode={recommendation.errorCode}
          />
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">{t('pageTitle')}</h1>
              <div className="flex shrink-0 items-center gap-2">
                <Button type="button" variant="secondary" onClick={() => setAboutOpen(true)}>
                  {t('about')}
                </Button>
                <LanguageSelect />
              </div>
            </div>
            <RecommendationForm {...recommendation} />
            <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
            {recommendation.status === 'error' ? (
              <div className="mt-6">
                <ResultPanel
                  status={recommendation.status}
                  result={recommendation.result}
                  errorMessage={recommendation.errorMessage}
                  errorCode={recommendation.errorCode}
                />
              </div>
            ) : null}
          </>
        )}
      </main>
    </div>
  )
}
