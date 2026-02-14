import { db } from '@/lib/storage/db'
import type { SRSCard } from '@/types/srs'

export async function getDueCards(limit: number = 50): Promise<SRSCard[]> {
  const today = new Date().toISOString().split('T')[0]

  const dueCards = await db.srsCards
    .where('nextReviewDate')
    .belowOrEqual(today)
    .and((card) => !card.suspended)
    .toArray()

  // Sort by overdue-ness (most overdue first)
  dueCards.sort((a, b) => {
    return a.nextReviewDate.localeCompare(b.nextReviewDate)
  })

  return dueCards.slice(0, limit)
}

export async function getNewCards(limit: number = 10): Promise<SRSCard[]> {
  const cards = await db.srsCards
    .where('repetition')
    .equals(0)
    .and((card) => !card.suspended)
    .toArray()

  return cards.slice(0, limit)
}

export async function buildReviewQueue(
  dailyReviewLimit: number = 50,
  dailyNewCards: number = 10
): Promise<SRSCard[]> {
  const dueCards = await getDueCards(dailyReviewLimit)
  const newCards = await getNewCards(dailyNewCards)

  // Interleave: 1 new card per 5 due cards
  const queue: SRSCard[] = []
  let dueIndex = 0
  let newIndex = 0

  while (dueIndex < dueCards.length || newIndex < newCards.length) {
    // Add up to 5 due cards
    for (let i = 0; i < 5 && dueIndex < dueCards.length; i++) {
      queue.push(dueCards[dueIndex++])
    }
    // Add 1 new card
    if (newIndex < newCards.length) {
      queue.push(newCards[newIndex++])
    }
  }

  return queue
}

export async function getDueCardCount(): Promise<number> {
  const today = new Date().toISOString().split('T')[0]
  return db.srsCards
    .where('nextReviewDate')
    .belowOrEqual(today)
    .and((card) => !card.suspended)
    .count()
}

export async function getTotalCardCount(): Promise<number> {
  return db.srsCards.count()
}
