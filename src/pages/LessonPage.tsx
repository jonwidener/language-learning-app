import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getLessonById, getVocabularyByIds, getExerciseSetById } from '@/data/lessons'
import { getStageById } from '@/data/stages'
import { useProgress } from '@/context/ProgressContext'
import { useSRS } from '@/hooks/useSRS'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import ProgressBar from '@/components/ui/ProgressBar'
import PinyinText from '@/components/chinese/PinyinText'
import CharacterDisplay from '@/components/chinese/CharacterDisplay'
import ExerciseSession from '@/components/exercises/ExerciseSession'
import type { LessonSection } from '@/types/curriculum'

export default function LessonPage() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const { progress, completeLesson, updateStreak } = useProgress()
  const { createCardsForLesson } = useSRS()
  const [currentSection, setCurrentSection] = useState(0)
  const [showExercises, setShowExercises] = useState(false)

  const lesson = getLessonById(lessonId ?? '')
  if (!lesson) {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-secondary)]">Lesson not found.</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/stages')}>
          Back to Stages
        </Button>
      </div>
    )
  }

  const stage = getStageById(lesson.stageId)
  const exerciseSet = getExerciseSetById(lesson.exerciseSetId)
  const sections = lesson.sections
  const section = sections[currentSection]
  const isLastSection = currentSection === sections.length - 1
  const isPracticeSection = section?.type === 'practice'

  const handleExerciseComplete = async (score: number, total: number) => {
    completeLesson(lesson.id, score, total)
    updateStreak()
    await createCardsForLesson(lesson.vocabularyIds, lesson.grammarIds)
  }

  if (showExercises && exerciseSet) {
    return (
      <ExerciseSession
        exerciseSet={exerciseSet}
        onComplete={handleExerciseComplete}
        onBack={() => setShowExercises(false)}
        lessonTitle={lesson.title}
      />
    )
  }

  return (
    <div>
      <button
        onClick={() => navigate(`/stages/${lesson.stageId}`)}
        className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-4 inline-flex items-center gap-1"
      >
        <span>←</span> {stage?.title ?? 'Back'}
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold">{lesson.title}</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">{lesson.titleChinese}</p>
      </div>

      <ProgressBar
        value={currentSection + 1}
        max={sections.length}
        color={stage?.color}
        className="mb-6"
        size="sm"
      />

      <SectionRenderer
        section={section}
        lesson={lesson}
      />

      <div className="flex items-center justify-between mt-8 pt-4 border-t border-[var(--color-border)]">
        <Button
          variant="ghost"
          onClick={() => setCurrentSection((s) => Math.max(0, s - 1))}
          disabled={currentSection === 0}
        >
          ← Previous
        </Button>

        <span className="text-sm text-[var(--color-text-secondary)]">
          {currentSection + 1} / {sections.length}
        </span>

        {isPracticeSection && exerciseSet ? (
          <Button onClick={() => setShowExercises(true)}>
            Start Practice →
          </Button>
        ) : isLastSection ? (
          <Button
            onClick={() => {
              if (!progress.completedLessons.includes(lesson.id)) {
                completeLesson(lesson.id, 0, 0)
              }
              navigate(`/stages/${lesson.stageId}`)
            }}
          >
            Finish →
          </Button>
        ) : (
          <Button onClick={() => setCurrentSection((s) => s + 1)}>
            Next →
          </Button>
        )}
      </div>
    </div>
  )
}

function SectionRenderer({ section, lesson }: { section: LessonSection; lesson: { id: string } }) {
  const vocabItems = section.items
    ? getVocabularyByIds(section.items)
    : []

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{section.title}</h2>

      <div className="prose prose-sm max-w-none">
        {section.content.split('\n').map((paragraph, i) => (
          <p key={i} className="mb-3 text-[var(--color-text)] leading-relaxed whitespace-pre-wrap">
            {formatContent(paragraph)}
          </p>
        ))}
      </div>

      {section.type === 'vocabulary' && vocabItems.length > 0 && (
        <div className="grid gap-3 mt-4">
          {vocabItems.map((vocab) => (
            <Card key={vocab.id}>
              <div className="flex items-center gap-4">
                <CharacterDisplay
                  character={vocab.character}
                  pinyin={vocab.pinyin}
                  meaning={vocab.meaning}
                  tones={vocab.tones}
                  size="md"
                  className="min-w-[80px]"
                />
                <div className="flex-1 ml-2">
                  <p className="font-medium">{vocab.meaning}</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {vocab.partOfSpeech}
                  </p>
                  {vocab.exampleSentences[0] && (
                    <div className="mt-2 text-sm">
                      <PinyinText
                        character={vocab.exampleSentences[0].chinese}
                        pinyin={vocab.exampleSentences[0].pinyin}
                        size="sm"
                      />
                      <p className="text-[var(--color-text-secondary)]">
                        {vocab.exampleSentences[0].english}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {section.type === 'practice' && (
        <Card className="mt-4 text-center py-6">
          <p className="text-4xl mb-3">📝</p>
          <p className="text-[var(--color-text-secondary)]">
            Ready to test your knowledge? Click "Start Practice" below.
          </p>
        </Card>
      )}
    </div>
  )
}

function formatContent(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}
