import { useState } from 'react'
import clsx from 'clsx'
import type { ToneIdentificationExercise } from '@/types/exercise'
import type { Tone } from '@/types/curriculum'
import { getToneColor } from '@/utils/tone'
import Button from '@/components/ui/Button'

interface Props {
  exercise: ToneIdentificationExercise
  onAnswer: (correct: boolean, answer: string) => void
}

export default function ToneIdentification({ exercise, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  const handleSubmit = () => {
    if (selected === null) return
    setRevealed(true)
  }

  const handleNext = () => {
    const correct = selected === exercise.correctTone
    const selectedOption = exercise.options.find((o) => o.tone === selected)
    onAnswer(correct, selectedOption?.label ?? '')
  }

  return (
    <div>
      <div className="text-center mb-6">
        <span
          className="text-7xl font-bold"
          style={{ color: getToneColor(exercise.correctTone as Tone) }}
        >
          {exercise.character}
        </span>
        {revealed && (
          <p className="mt-2 text-lg" style={{ color: getToneColor(exercise.correctTone as Tone) }}>
            {exercise.pinyin}
          </p>
        )}
      </div>

      <p className="text-center text-[var(--color-text-secondary)] mb-4">
        {exercise.prompt}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {exercise.options.map((option) => (
          <button
            key={option.tone}
            onClick={() => !revealed && setSelected(option.tone)}
            className={clsx(
              'px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium text-center',
              !revealed && selected === option.tone && 'border-[var(--color-primary)] bg-red-50 dark:bg-red-950',
              !revealed && selected !== option.tone && 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]',
              revealed && option.tone === exercise.correctTone && 'border-green-500 bg-green-50 dark:bg-green-950',
              revealed && selected === option.tone && option.tone !== exercise.correctTone && 'border-red-500 bg-red-50 dark:bg-red-950',
              revealed && option.tone !== exercise.correctTone && selected !== option.tone && 'opacity-50',
            )}
            disabled={revealed}
          >
            {option.label}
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
