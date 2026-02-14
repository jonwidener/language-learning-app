export interface LessonScore {
  lessonId: string
  score: number
  totalQuestions: number
  completedAt: string
  attempts: number
}

export interface StreakData {
  currentStreak: number
  longestStreak: number
  lastActiveDate: string | null
}

export interface UserStatistics {
  totalReviews: number
  totalLessonsCompleted: number
  totalStudyTimeMs: number
  vocabularyLearned: number
}

export interface UserProgress {
  currentStageId: string
  completedLessons: string[]
  lessonScores: Record<string, LessonScore>
  streak: StreakData
  statistics: UserStatistics
}

export type ThemeMode = 'light' | 'dark' | 'system'

export interface UserSettings {
  showPinyin: boolean
  dailyNewCards: number
  dailyReviewLimit: number
  theme: ThemeMode
  fontSize: 'small' | 'medium' | 'large'
  autoPlayAudio: boolean
}

export const DEFAULT_SETTINGS: UserSettings = {
  showPinyin: true,
  dailyNewCards: 10,
  dailyReviewLimit: 50,
  theme: 'system',
  fontSize: 'medium',
  autoPlayAudio: false,
}

export const DEFAULT_PROGRESS: UserProgress = {
  currentStageId: 'stage-1',
  completedLessons: [],
  lessonScores: {},
  streak: {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
  },
  statistics: {
    totalReviews: 0,
    totalLessonsCompleted: 0,
    totalStudyTimeMs: 0,
    vocabularyLearned: 0,
  },
}
