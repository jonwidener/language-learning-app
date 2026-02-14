interface ExerciseBase {
  id: string
  lessonId: string
  order: number
  prompt: string
  hint?: string
}

export interface MultipleChoiceExercise extends ExerciseBase {
  type: 'multiple-choice'
  question: string
  options: string[]
  correctIndex: number
}

export interface ToneIdentificationExercise extends ExerciseBase {
  type: 'tone-identification'
  character: string
  pinyin: string
  correctTone: number
  options: { tone: number; label: string }[]
}

export interface CharacterPinyinMatchExercise extends ExerciseBase {
  type: 'character-pinyin-match'
  pairs: { character: string; pinyin: string }[]
}

export interface FillInBlankExercise extends ExerciseBase {
  type: 'fill-in-blank'
  sentence: string
  blank: string
  answer: string
  acceptableAnswers: string[]
}

export interface TranslationExercise extends ExerciseBase {
  type: 'translation'
  source: string
  sourceLanguage: 'chinese' | 'english'
  answer: string
  acceptableAnswers: string[]
}

export type Exercise =
  | MultipleChoiceExercise
  | ToneIdentificationExercise
  | CharacterPinyinMatchExercise
  | FillInBlankExercise
  | TranslationExercise

export interface ExerciseSet {
  id: string
  lessonId: string
  exercises: Exercise[]
}

export interface ExerciseResult {
  exerciseId: string
  correct: boolean
  userAnswer: string
  timeSpentMs: number
}

export interface ExerciseSessionResult {
  exerciseSetId: string
  lessonId: string
  results: ExerciseResult[]
  score: number
  totalQuestions: number
  completedAt: string
}
