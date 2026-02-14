import type { Stage } from '@/types/curriculum'

export const stages: Stage[] = [
  {
    id: 'stage-1',
    order: 1,
    title: 'Foundation',
    titleChinese: '基础',
    description: 'Build your foundation with pinyin, tones, basic greetings, and numbers. Learn to introduce yourself and handle simple exchanges.',
    color: '#e74c3c',
    lessonIds: ['lesson-1-1', 'lesson-1-2', 'lesson-1-3'],
    totalVocabulary: 25,
    estimatedHours: '20-30',
  },
  {
    id: 'stage-2',
    order: 2,
    title: 'Survival',
    titleChinese: '生存',
    description: 'Navigate daily life situations — ordering food, shopping, asking for directions, and telling time.',
    color: '#e67e22',
    lessonIds: [],
    totalVocabulary: 150,
    estimatedHours: '40-60',
  },
  {
    id: 'stage-3',
    order: 3,
    title: 'Conversational',
    titleChinese: '会话',
    description: 'Express opinions, describe experiences, discuss plans, and handle more complex social situations.',
    color: '#f1c40f',
    lessonIds: [],
    totalVocabulary: 300,
    estimatedHours: '60-80',
  },
  {
    id: 'stage-4',
    order: 4,
    title: 'Intermediate',
    titleChinese: '中级',
    description: 'Read simple articles, write paragraphs, understand spoken Chinese at normal speed, and discuss abstract topics.',
    color: '#27ae60',
    lessonIds: [],
    totalVocabulary: 600,
    estimatedHours: '80-120',
  },
  {
    id: 'stage-5',
    order: 5,
    title: 'Advanced',
    titleChinese: '高级',
    description: 'Engage with native content, understand idioms and cultural references, write essays, and debate topics.',
    color: '#2980b9',
    lessonIds: [],
    totalVocabulary: 1000,
    estimatedHours: '120-160',
  },
  {
    id: 'stage-6',
    order: 6,
    title: 'Mastery',
    titleChinese: '精通',
    description: 'Near-native comprehension, nuanced expression, classical Chinese basics, and professional communication.',
    color: '#8e44ad',
    lessonIds: [],
    totalVocabulary: 2000,
    estimatedHours: '200+',
  },
]

export function getStageById(id: string): Stage | undefined {
  return stages.find((s) => s.id === id)
}
