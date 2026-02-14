import { useState } from 'react'
import Button from './Button'

interface Props {
  onComplete: () => void
}

const steps = [
  {
    title: 'Welcome to MandarinApp!',
    emoji: '🇨🇳',
    description:
      'Your interactive guide to learning Mandarin Chinese from zero to fluency. Everything runs locally in your browser — no account needed.',
  },
  {
    title: 'Structured Lessons',
    emoji: '📚',
    description:
      'Follow 6 stages of carefully designed lessons covering pinyin, vocabulary, grammar, and cultural notes. Each lesson builds on the last.',
  },
  {
    title: 'Spaced Repetition',
    emoji: '🧠',
    description:
      'Vocabulary is automatically added to your review deck. The SM-2 algorithm schedules reviews at optimal intervals for long-term retention.',
  },
  {
    title: 'Practice Exercises',
    emoji: '✏️',
    description:
      'Test your knowledge with multiple choice, tone identification, character-pinyin matching, fill-in-the-blank, and translation exercises.',
  },
]

export default function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0)
  const current = steps[step]
  const isLast = step === steps.length - 1

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-bg)]">
      <div className="max-w-md w-full text-center">
        <div className="text-7xl mb-6">{current.emoji}</div>
        <h1 className="text-2xl font-bold mb-3">{current.title}</h1>
        <p className="text-[var(--color-text-secondary)] mb-8 leading-relaxed">
          {current.description}
        </p>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === step ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
          {isLast ? (
            <Button size="lg" onClick={onComplete}>
              Get Started
            </Button>
          ) : (
            <Button size="lg" onClick={() => setStep((s) => s + 1)}>
              Next
            </Button>
          )}
        </div>

        {!isLast && (
          <button
            onClick={onComplete}
            className="mt-4 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          >
            Skip intro
          </button>
        )}
      </div>
    </div>
  )
}
