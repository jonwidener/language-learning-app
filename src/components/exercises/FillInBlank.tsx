import { useState } from 'react'
import clsx from 'clsx'
import type { FillInBlankExercise } from '@/types/exercise'
import Button from '@/components/ui/Button'

interface Props {
  exercise: FillInBlankExercise
  onAnswer: (correct: boolean, answer: string) => void
}

export default function FillInBlank({ exercise, onAnswer }: Props) {
  const [input, setInput] = useState('')
  const [revealed, setRevealed] = useState(false)

  const isCorrect = exercise.acceptableAnswers.includes(input.trim()) || input.trim() === exercise.answer

  const handleSubmit = () => {
    if (!input.trim()) return
    setRevealed(true)
  }

  const handleNext = () => {
    onAnswer(isCorrect, input.trim())
  }

  return (
    <div>
      <p className="text-lg mb-4">{exercise.prompt}</p>

      <div className="text-xl mb-6 p-4 bg-[var(--color-bg-secondary)] rounded-lg">
        {exercise.sentence.split(exercise.blank).map((part, i, arr) => (
          <span key={i}>
            {part}
            {i < arr.length - 1 && (
              <span className="inline-block min-w-[60px] border-b-2 border-[var(--color-primary)] mx-1">
                {revealed ? (
                  <span
                    className={clsx(
                      'font-bold',
                      isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    )}
                  >
                    {input.trim() || '?'}
                  </span>
                ) : (
                  input && <span className="text-[var(--color-primary)]">{input}</span>
                )}
              </span>
            )}
          </span>
        ))}
      </div>

      {!revealed && (
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Type your answer..."
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none text-lg"
          autoFocus
        />
      )}

      {revealed && !isCorrect && (
        <p className="text-sm mt-3 text-[var(--color-text-secondary)]">
          Correct answer: <strong className="text-green-600 dark:text-green-400">{exercise.answer}</strong>
        </p>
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
