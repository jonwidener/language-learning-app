export type CardType = 'vocabulary' | 'grammar'

export interface CardFace {
  primary: string
  secondary?: string
  tertiary?: string
}

export interface SRSCard {
  id?: number
  sourceId: string
  cardType: CardType
  front: CardFace
  back: CardFace
  interval: number
  repetition: number
  efactor: number
  nextReviewDate: string
  lastReviewDate: string | null
  suspended: boolean
  createdAt: string
}

export type ReviewGrade = 1 | 3 | 4 | 5

export interface ReviewRecord {
  id?: number
  cardId: number
  grade: ReviewGrade
  previousInterval: number
  newInterval: number
  previousEfactor: number
  newEfactor: number
  reviewedAt: string
}

export interface SM2Input {
  interval: number
  repetition: number
  efactor: number
}

export interface SM2Output {
  interval: number
  repetition: number
  efactor: number
}

export interface ReviewSessionStats {
  totalCards: number
  cardsReviewed: number
  correctCount: number
  againCount: number
  averageGrade: number
  startedAt: string
  completedAt?: string
}
