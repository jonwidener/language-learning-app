import { useState } from 'react'
import clsx from 'clsx'
import type { MultipleChoiceExercise } from '@/types/exercise'
import Button from '@/components/ui/Button'

interface Props {
  exercise: MultipleChoiceExercise
  onAnswer: (correct: boolean, answer: string) => void
}

export default function MultipleChoice({ exercise, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  const handleSelect = (index: number) => {
    if (revealed) return
    setSelected(index)
  }

  const handleSubmit = () => {
    if (selected === null) return
    setRevealed(true)
  }

  const handleNext = () => {
    const correct = selected === exercise.correctIndex
    onAnswer(correct, exercise.options[selected!])
  }

  return (
    <div>
      <h3 className="text-lg font-medium mb-4">{exercise.question}</h3>
      <div className="grid gap-2">
        {exercise.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={clsx(
              'w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium',
              !revealed && selected === i && 'border-[var(--color-primary)] bg-red-50 dark:bg-red-950',
              !revealed && selected !== i && 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]',
              revealed && i === exercise.correctIndex && 'border-green-500 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300',
              revealed && selected === i && i !== exercise.correctIndex && 'border-red-500 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300',
              revealed && i !== exercise.correctIndex && selected !== i && 'border-[var(--color-border)] opacity-50',
            )}
            disabled={revealed}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        {!revealed ? (
          <Button onClick={handleSubmit} disabled={selected === null}>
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
