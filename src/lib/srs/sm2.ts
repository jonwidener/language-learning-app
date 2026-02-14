import type { SM2Input, SM2Output, ReviewGrade } from '@/types/srs'

export function sm2(input: SM2Input, grade: ReviewGrade): SM2Output {
  const { interval, repetition, efactor } = input

  let newInterval: number
  let newRepetition: number
  let newEfactor: number

  if (grade >= 3) {
    // Correct response
    if (repetition === 0) {
      newInterval = 1
    } else if (repetition === 1) {
      newInterval = 6
    } else {
      newInterval = Math.round(interval * efactor)
    }
    newRepetition = repetition + 1
  } else {
    // Incorrect — reset
    newInterval = 1
    newRepetition = 0
  }

  // Update ease factor
  // SM-2 formula: EF' = EF + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  newEfactor = efactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  if (newEfactor < 1.3) newEfactor = 1.3

  return {
    interval: newInterval,
    repetition: newRepetition,
    efactor: Math.round(newEfactor * 100) / 100,
  }
}

export function getNextReviewDate(interval: number): string {
  const date = new Date()
  date.setDate(date.getDate() + interval)
  return date.toISOString().split('T')[0]
}

export const GRADE_LABELS: Record<ReviewGrade, string> = {
  1: 'Again',
  3: 'Hard',
  4: 'Good',
  5: 'Easy',
}

export const GRADE_COLORS: Record<ReviewGrade, string> = {
  1: '#e74c3c',
  3: '#e67e22',
  4: '#27ae60',
  5: '#2980b9',
}
