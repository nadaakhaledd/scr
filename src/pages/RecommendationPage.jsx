import RecommendationForm from '../components/recommendation/RecommendationForm'
import ResultPanel from '../components/recommendation/ResultPanel'
import SectionHeading from '../components/ui/SectionHeading'
import { useCropRecommendation } from '../hooks/useCropRecommendation'

export default function RecommendationPage() {
  const recommendation = useCropRecommendation()

  return (
    <div className="space-y-6">
      <SectionHeading
        as="h1"
        eyebrow="Crop recommendation"
        title="Enter the field measurements."
        description="Seven values are checked here, then posted to the Flask prediction service. This page does not choose a crop by itself."
      />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <RecommendationForm {...recommendation} />
        <div className="xl:sticky xl:top-24">
          <ResultPanel
            status={recommendation.status}
            result={recommendation.result}
            errorMessage={recommendation.errorMessage}
            errorCode={recommendation.errorCode}
            prepareAnother={recommendation.prepareAnother}
          />
        </div>
      </div>
    </div>
  )
}
