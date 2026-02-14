import { useState } from 'react'
import type { SRSCard, ReviewGrade } from '@/types/srs'
import { useSRS } from '@/hooks/useSRS'
import FlashCard from './FlashCard'
import GradeButtons from './GradeButtons'
import ProgressBar from '@/components/ui/ProgressBar'

interface Props {
  cards: SRSCard[]
  onComplete: (stats: { reviewed: number; correct: number }) => void
}

export default function ReviewSession({ cards, onComplete }: Props) {
  const { reviewCard } = useSRS()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showGrade, setShowGrade] = useState(false)
  const [stats, setStats] = useState({ reviewed: 0, correct: 0 })

  const card = cards[currentIndex]

  const handleFlip = () => {
    setShowGrade(true)
  }

  const handleGrade = async (grade: ReviewGrade) => {
    await reviewCard(card, grade)

    const newStats = {
      reviewed: stats.reviewed + 1,
      correct: stats.correct + (grade >= 3 ? 1 : 0),
    }
    setStats(newStats)

    if (currentIndex < cards.length - 1) {
      setCurrentIndex((i) => i + 1)
      setShowGrade(false)
    } else {
      onComplete(newStats)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-[var(--color-text-secondary)]">
          Card {currentIndex + 1} of {cards.length}
        </span>
        <span className="text-sm text-[var(--color-text-secondary)]">
          {stats.correct} correct
        </span>
      </div>

      <ProgressBar
        value={currentIndex + 1}
        max={cards.length}
        className="mb-6"
        size="sm"
      />

      <FlashCard
        key={card.id}
        card={card}
        onFlip={handleFlip}
      />

      <div className="mt-6">
        {showGrade ? (
          <GradeButtons onGrade={handleGrade} />
        ) : (
          <p className="text-center text-sm text-[var(--color-text-secondary)]">
            Tap the card to reveal the answer
          </p>
        )}
      </div>
    </div>
  )
}
