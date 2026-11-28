import { TooltipProvider } from '@/components/ui/tooltip'
import { LanguageProvider } from './i18n/locale'
import RecommendationPage from './pages/RecommendationPage'

export default function App() {
  return (
    <LanguageProvider>
      <TooltipProvider>
        <RecommendationPage />
      </TooltipProvider>
    </LanguageProvider>
  )
}
