import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SettingsProvider } from '@/context/SettingsContext'
import { ProgressProvider } from '@/context/ProgressContext'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import Onboarding from '@/components/ui/Onboarding'
import AppLayout from '@/components/layout/AppLayout'
import DashboardPage from '@/pages/DashboardPage'
import StageOverviewPage from '@/pages/StageOverviewPage'
import StageDetailPage from '@/pages/StageDetailPage'
import LessonPage from '@/pages/LessonPage'
import ReviewPage from '@/pages/ReviewPage'
import DictionaryPage from '@/pages/DictionaryPage'
import SettingsPage from '@/pages/SettingsPage'

const ONBOARDING_KEY = 'mandarin-app-onboarding-complete'

export default function App() {
  const [onboarded, setOnboarded] = useState(
    () => localStorage.getItem(ONBOARDING_KEY) === 'true'
  )

  const handleOnboardingComplete = () => {
    localStorage.setItem(ONBOARDING_KEY, 'true')
    setOnboarded(true)
  }

  return (
    <ErrorBoundary>
      <SettingsProvider>
        <ProgressProvider>
          {!onboarded ? (
            <Onboarding onComplete={handleOnboardingComplete} />
          ) : (
            <BrowserRouter>
              <Routes>
                <Route element={<AppLayout />}>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/stages" element={<StageOverviewPage />} />
                  <Route path="/stages/:stageId" element={<StageDetailPage />} />
                  <Route path="/lesson/:lessonId" element={<LessonPage />} />
                  <Route path="/review" element={<ReviewPage />} />
                  <Route path="/dictionary" element={<DictionaryPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          )}
        </ProgressProvider>
      </SettingsProvider>
    </ErrorBoundary>
  )
}
