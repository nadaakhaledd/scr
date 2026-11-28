import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ApiStatusProvider } from './context/ApiStatusProvider'
import AppShell from './components/layout/AppShell'
import AboutPage from './pages/AboutPage'
import DashboardPage from './pages/DashboardPage'
import RecommendationPage from './pages/RecommendationPage'

export default function App() {
  return (
    <BrowserRouter>
      <ApiStatusProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="recommend" element={<RecommendationPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </ApiStatusProvider>
    </BrowserRouter>
  )
}
