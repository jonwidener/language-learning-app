export type Tone = 1 | 2 | 3 | 4 | 5

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'particle'
  | 'measure-word'
  | 'number'
  | 'interjection'
  | 'conjunction'
  | 'preposition'

export interface ExampleSentence {
  chinese: string
  pinyin: string
  english: string
}

export interface VocabularyItem {
  id: string
  character: string
  pinyin: string
  pinyinNumbered: string
  meaning: string
  tones: Tone[]
  partOfSpeech: PartOfSpeech
  exampleSentences: ExampleSentence[]
  stageId: string
  lessonId: string
  tags: string[]
}

export interface GrammarPoint {
  id: string
  pattern: string
  patternChinese: string
  name: string
  explanation: string
  examples: ExampleSentence[]
  stageId: string
  lessonId: string
}

export type LessonSectionType =
  | 'introduction'
  | 'vocabulary'
  | 'grammar'
  | 'dialogue'
  | 'cultural-note'
  | 'practice'

export interface LessonSection {
  type: LessonSectionType
  title: string
  content: string
  items?: string[]
}

export interface Lesson {
  id: string
  stageId: string
  order: number
  title: string
  titleChinese: string
  description: string
  vocabularyIds: string[]
  grammarIds: string[]
  sections: LessonSection[]
  exerciseSetId: string
}

export interface Stage {
  id: string
  order: number
  title: string
  titleChinese: string
  description: string
  color: string
  lessonIds: string[]
  totalVocabulary: number
  estimatedHours: string
}
