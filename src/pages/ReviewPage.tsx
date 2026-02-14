import { useState, useEffect } from 'react'
import { buildReviewQueue, getDueCardCount, getTotalCardCount } from '@/lib/srs/queue'
import { useSettings } from '@/context/SettingsContext'
import { useProgress } from '@/context/ProgressContext'
import type { SRSCard } from '@/types/srs'
import ReviewSession from '@/components/srs/ReviewSession'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

type ReviewState = 'loading' | 'ready' | 'reviewing' | 'complete'

export default function ReviewPage() {
  const { settings } = useSettings()
  const { updateStreak } = useProgress()
  const [state, setState] = useState<ReviewState>('loading')
  const [queue, setQueue] = useState<SRSCard[]>([])
  const [dueCount, setDueCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, correct: 0 })

  useEffect(() => {
    loadCounts()
  }, [])

  const loadCounts = async () => {
    const [due, total] = await Promise.all([getDueCardCount(), getTotalCardCount()])
    setDueCount(due)
    setTotalCount(total)
    setState('ready')
  }

  const startReview = async () => {
    const cards = await buildReviewQueue(settings.dailyReviewLimit, settings.dailyNewCards)
    if (cards.length === 0) return
    setQueue(cards)
    setState('reviewing')
  }

  const handleComplete = (stats: { reviewed: number; correct: number }) => {
    setSessionStats(stats)
    updateStreak()
    setState('complete')
  }

  if (state === 'loading') {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-secondary)]">Loading review queue...</p>
      </div>
    )
  }

  if (state === 'reviewing') {
    return (
      <div>
        <ReviewSession cards={queue} onComplete={handleComplete} />
      </div>
    )
  }

  if (state === 'complete') {
    const percent = sessionStats.reviewed > 0
      ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100)
      : 0

    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🎊</div>
        <h2 className="text-2xl font-bold mb-2">Review Complete!</h2>
        <p className="text-[var(--color-text-secondary)] mb-6">
          Great work on your daily review.
        </p>

        <Card className="max-w-sm mx-auto mb-8">
          <div className="text-center space-y-3">
            <div>
              <p className="text-4xl font-bold text-[var(--color-primary)]">{sessionStats.reviewed}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">Cards reviewed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{percent}%</p>
              <p className="text-sm text-[var(--color-text-secondary)]">Accuracy</p>
            </div>
          </div>
        </Card>

        <Button
          onClick={() => {
            loadCounts()
            setState('ready')
          }}
        >
          Done
        </Button>
      </div>
    )
  }

  // Ready state
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Review</h1>
      <p className="text-[var(--color-text-secondary)] mb-6">
        Spaced repetition review to strengthen your memory.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{dueCount}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">Cards due</p>
        </Card>
        <Card>
          <p className="text-3xl font-bold">{totalCount}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">Total cards</p>
        </Card>
      </div>

      {dueCount > 0 || totalCount > 0 ? (
        <Button onClick={startReview} size="lg" className="w-full">
          Start Review ({Math.min(dueCount + settings.dailyNewCards, settings.dailyReviewLimit)} cards)
        </Button>
      ) : (
        <Card className="text-center py-8">
          <p className="text-4xl mb-3">📚</p>
          <p className="text-[var(--color-text-secondary)] mb-2">No cards to review yet!</p>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Complete lessons to add vocabulary to your review queue.
          </p>
        </Card>
      )}
    </div>
  )
}
