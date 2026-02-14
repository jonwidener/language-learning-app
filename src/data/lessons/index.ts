import type { Lesson, VocabularyItem, GrammarPoint } from '@/types/curriculum'
import type { ExerciseSet } from '@/types/exercise'
import {
  lesson1, lesson1Vocabulary, lesson1Grammar, lesson1Exercises,
  lesson2, lesson2Vocabulary, lesson2Grammar, lesson2Exercises,
  lesson3, lesson3Vocabulary, lesson3Grammar, lesson3Exercises,
} from './stage1'

export const allLessons: Lesson[] = [lesson1, lesson2, lesson3]

export const allVocabulary: VocabularyItem[] = [
  ...lesson1Vocabulary,
  ...lesson2Vocabulary,
  ...lesson3Vocabulary,
]

export const allGrammar: GrammarPoint[] = [
  ...lesson1Grammar,
  ...lesson2Grammar,
  ...lesson3Grammar,
]

export const allExerciseSets: ExerciseSet[] = [
  lesson1Exercises,
  lesson2Exercises,
  lesson3Exercises,
]

export function getLessonById(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id)
}

export function getVocabularyById(id: string): VocabularyItem | undefined {
  return allVocabulary.find((v) => v.id === id)
}

export function getVocabularyByIds(ids: string[]): VocabularyItem[] {
  return ids.map((id) => allVocabulary.find((v) => v.id === id)).filter(Boolean) as VocabularyItem[]
}

export function getGrammarById(id: string): GrammarPoint | undefined {
  return allGrammar.find((g) => g.id === id)
}

export function getExerciseSetById(id: string): ExerciseSet | undefined {
  return allExerciseSets.find((e) => e.id === id)
}

export function getLessonsByStage(stageId: string): Lesson[] {
  return allLessons.filter((l) => l.stageId === stageId)
}

export function getVocabularyByStage(stageId: string): VocabularyItem[] {
  return allVocabulary.filter((v) => v.stageId === stageId)
}
