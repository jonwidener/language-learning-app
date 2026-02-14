import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { DEFAULT_PROGRESS, type UserProgress, type LessonScore } from '@/types/progress'

const PROGRESS_KEY = 'mandarin-app-progress'

interface ProgressContextValue {
  progress: UserProgress
  completeLesson: (lessonId: string, score: number, totalQuestions: number) => void
  updateStreak: () => void
  resetProgress: () => void
  setProgress: (progress: UserProgress) => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

function loadProgress(): UserProgress {
  try {
    const stored = localStorage.getItem(PROGRESS_KEY)
    if (stored) {
      return { ...DEFAULT_PROGRESS, ...JSON.parse(stored) }
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_PROGRESS }
}

function saveProgress(progress: UserProgress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

function getToday(): string {
  return new Date().toISOString().split('T')[0]
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgressState] = useState<UserProgress>(loadProgress)

  const setProgress = useCallback((p: UserProgress) => {
    setProgressState(p)
    saveProgress(p)
  }, [])

  const completeLesson = useCallback((lessonId: string, score: number, totalQuestions: number) => {
    setProgressState((prev) => {
      const existing = prev.lessonScores[lessonId]
      const lessonScore: LessonScore = {
        lessonId,
        score,
        totalQuestions,
        completedAt: new Date().toISOString(),
        attempts: (existing?.attempts ?? 0) + 1,
      }

      const completedLessons = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId]

      const next: UserProgress = {
        ...prev,
        completedLessons,
        lessonScores: { ...prev.lessonScores, [lessonId]: lessonScore },
        statistics: {
          ...prev.statistics,
          totalLessonsCompleted: completedLessons.length,
          vocabularyLearned: completedLessons.length * 8,
        },
      }
      saveProgress(next)
      return next
    })
  }, [])

  const updateStreak = useCallback(() => {
    setProgressState((prev) => {
      const today = getToday()
      const lastActive = prev.streak.lastActiveDate

      if (lastActive === today) return prev

      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yesterdayStr = yesterday.toISOString().split('T')[0]

      const newStreak = lastActive === yesterdayStr
        ? prev.streak.currentStreak + 1
        : 1

      const next: UserProgress = {
        ...prev,
        streak: {
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, prev.streak.longestStreak),
          lastActiveDate: today,
        },
      }
      saveProgress(next)
      return next
    })
  }, [])

  const resetProgress = useCallback(() => {
    const fresh = { ...DEFAULT_PROGRESS }
    setProgressState(fresh)
    saveProgress(fresh)
  }, [])

  return (
    <ProgressContext.Provider value={{ progress, completeLesson, updateStreak, resetProgress, setProgress }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
