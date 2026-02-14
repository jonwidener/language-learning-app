import { useState } from 'react'
import clsx from 'clsx'
import type { TranslationExercise as TranslationExerciseType } from '@/types/exercise'
import Button from '@/components/ui/Button'

interface Props {
  exercise: TranslationExerciseType
  onAnswer: (correct: boolean, answer: string) => void
}

export default function TranslationExercise({ exercise, onAnswer }: Props) {
  const [input, setInput] = useState('')
  const [revealed, setRevealed] = useState(false)

  const normalizedInput = input.trim().toLowerCase().replace(/[。.!！?？]/g, '')
  const isCorrect = exercise.acceptableAnswers.some(
    (a) => a.toLowerCase().replace(/[。.!！?？]/g, '') === normalizedInput
  ) || exercise.answer.toLowerCase().replace(/[。.!！?？]/g, '') === normalizedInput

  const handleSubmit = () => {
    if (!input.trim()) return
    setRevealed(true)
  }

  const handleNext = () => {
    onAnswer(isCorrect, input.trim())
  }

  return (
    <div>
      <p className="text-sm text-[var(--color-text-secondary)] mb-2">
        Translate from {exercise.sourceLanguage === 'chinese' ? 'Chinese' : 'English'}:
      </p>

      <div className="text-xl font-medium mb-6 p-4 bg-[var(--color-bg-secondary)] rounded-lg">
        {exercise.source}
      </div>

      {!revealed && (
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSubmit()
            }
          }}
          placeholder={`Type your translation in ${exercise.sourceLanguage === 'chinese' ? 'English' : 'Chinese'}...`}
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none text-lg resize-none"
          rows={2}
          autoFocus
        />
      )}

      {revealed && (
        <div
          className={clsx(
            'p-4 rounded-lg border-2',
            isCorrect
              ? 'border-green-500 bg-green-50 dark:bg-green-950'
              : 'border-red-500 bg-red-50 dark:bg-red-950'
          )}
        >
          <p className="font-medium mb-1">
            Your answer: {input.trim()}
          </p>
          {!isCorrect && (
            <p className="text-sm text-[var(--color-text-secondary)]">
              Expected: <strong>{exercise.answer}</strong>
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex justify-end">
        {!revealed ? (
          <Button onClick={handleSubmit} disabled={!input.trim()}>
            Check Answer
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Continue →
          </Button>
        )}
      </div>
    </div>
  )
}
