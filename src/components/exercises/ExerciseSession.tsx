import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ExerciseSet, ExerciseResult } from '@/types/exercise'
import ExerciseCard from './ExerciseCard'
import ProgressBar from '@/components/ui/ProgressBar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

interface Props {
  exerciseSet: ExerciseSet
  onComplete: (score: number, total: number) => void
  onBack: () => void
  lessonTitle: string
}

export default function ExerciseSession({ exerciseSet, onComplete, onBack, lessonTitle }: Props) {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [results, setResults] = useState<ExerciseResult[]>([])
  const [finished, setFinished] = useState(false)

  const exercises = exerciseSet.exercises
  const total = exercises.length
  const current = exercises[currentIndex]

  const handleAnswer = (correct: boolean, answer: string) => {
    const result: ExerciseResult = {
      exerciseId: current.id,
      correct,
      userAnswer: answer,
      timeSpentMs: 0,
    }
    const newResults = [...results, result]
    setResults(newResults)

    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      const score = newResults.filter((r) => r.correct).length
      onComplete(score, total)
      setFinished(true)
    }
  }

  if (finished) {
    const score = results.filter((r) => r.correct).length
    const percent = Math.round((score / total) * 100)

    return (
      <div className="text-center py-8" aria-live="polite">
        <div className="text-6xl mb-4">
          {percent >= 80 ? '🎉' : percent >= 60 ? '👍' : '📚'}
        </div>
        <h2 className="text-2xl font-bold mb-2">Practice Complete!</h2>
        <p className="text-lg text-[var(--color-text-secondary)] mb-6">
          {lessonTitle}
        </p>

        <Card className="max-w-sm mx-auto mb-8">
          <div className="text-center">
            <p className="text-4xl font-bold text-[var(--color-primary)]">{percent}%</p>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              {score} of {total} correct
            </p>
          </div>

          <div className="mt-4 space-y-2">
            {results.map((result, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm"
              >
                <span>{result.correct ? '✅' : '❌'}</span>
                <span className="text-[var(--color-text-secondary)]">
                  Question {i + 1}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex gap-3 justify-center">
          <Button variant="secondary" onClick={onBack}>
            Review Lesson
          </Button>
          <Button onClick={() => navigate(`/stages/${exerciseSet.lessonId.split('-').slice(0, 2).join('-')}`)}>
            Continue
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
        >
          ← Back to Lesson
        </button>
        <span className="text-sm text-[var(--color-text-secondary)]">
          {currentIndex + 1} / {total}
        </span>
      </div>

      <ProgressBar value={currentIndex + 1} max={total} className="mb-6" size="sm" />

      <Card className="p-6">
        <ExerciseCard
          key={current.id}
          exercise={current}
          onAnswer={handleAnswer}
        />
      </Card>
    </div>
  )
}
