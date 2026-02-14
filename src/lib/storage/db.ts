import Dexie, { type Table } from 'dexie'
import type { SRSCard, ReviewRecord } from '@/types/srs'

export interface LessonScoreRecord {
  id?: number
  lessonId: string
  score: number
  totalQuestions: number
  completedAt: string
  attempt: number
}

export class MandarinDB extends Dexie {
  srsCards!: Table<SRSCard, number>
  reviewHistory!: Table<ReviewRecord, number>
  lessonScores!: Table<LessonScoreRecord, number>

  constructor() {
    super('MandarinLearningApp')

    this.version(1).stores({
      srsCards: '++id, sourceId, cardType, nextReviewDate, suspended',
      reviewHistory: '++id, cardId, reviewedAt',
      lessonScores: '++id, lessonId, completedAt',
    })
  }
}

export const db = new MandarinDB()

export async function exportAllData(): Promise<string> {
  const srsCards = await db.srsCards.toArray()
  const reviewHistory = await db.reviewHistory.toArray()
  const lessonScores = await db.lessonScores.toArray()

  const settings = localStorage.getItem('mandarin-app-settings')
  const progress = localStorage.getItem('mandarin-app-progress')

  return JSON.stringify({
    version: 1,
    exportedAt: new Date().toISOString(),
    srsCards,
    reviewHistory,
    lessonScores,
    settings: settings ? JSON.parse(settings) : null,
    progress: progress ? JSON.parse(progress) : null,
  }, null, 2)
}

export async function importAllData(json: string): Promise<void> {
  const data = JSON.parse(json)

  await db.transaction('rw', db.srsCards, db.reviewHistory, db.lessonScores, async () => {
    await db.srsCards.clear()
    await db.reviewHistory.clear()
    await db.lessonScores.clear()

    if (data.srsCards?.length) await db.srsCards.bulkAdd(data.srsCards)
    if (data.reviewHistory?.length) await db.reviewHistory.bulkAdd(data.reviewHistory)
    if (data.lessonScores?.length) await db.lessonScores.bulkAdd(data.lessonScores)
  })

  if (data.settings) {
    localStorage.setItem('mandarin-app-settings', JSON.stringify(data.settings))
  }
  if (data.progress) {
    localStorage.setItem('mandarin-app-progress', JSON.stringify(data.progress))
  }
}

export async function resetAllData(): Promise<void> {
  await db.transaction('rw', db.srsCards, db.reviewHistory, db.lessonScores, async () => {
    await db.srsCards.clear()
    await db.reviewHistory.clear()
    await db.lessonScores.clear()
  })
  localStorage.removeItem('mandarin-app-settings')
  localStorage.removeItem('mandarin-app-progress')
}
