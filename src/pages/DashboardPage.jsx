import OverviewGrid from '../components/dashboard/OverviewGrid'
import RecommendEntry from '../components/dashboard/RecommendEntry'
import StatsGrid from '../components/dashboard/StatsGrid'
import WelcomeBanner from '../components/dashboard/WelcomeBanner'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomeBanner />
      <OverviewGrid />
      <StatsGrid />
      <RecommendEntry />
    </div>
  )
}
