import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProgress } from '@/context/ProgressContext'
import { getStageById, stages } from '@/data/stages'
import { getLessonsByStage, allLessons } from '@/data/lessons'
import { getDueCardCount, getTotalCardCount } from '@/lib/srs/queue'
import StreakCounter from '@/components/progress/StreakCounter'
import ProgressBar from '@/components/ui/ProgressBar'
import Card from '@/components/ui/Card'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { progress } = useProgress()
  const [dueCount, setDueCount] = useState(0)
  const [totalCards, setTotalCards] = useState(0)

  useEffect(() => {
    loadSRSCounts()
  }, [])

  const loadSRSCounts = async () => {
    const [due, total] = await Promise.all([getDueCardCount(), getTotalCardCount()])
    setDueCount(due)
    setTotalCards(total)
  }

  const currentStage = getStageById(progress.currentStageId)
  const currentStageLessons = currentStage ? getLessonsByStage(currentStage.id) : []
  const completedInStage = currentStageLessons.filter(
    (l) => progress.completedLessons.includes(l.id)
  ).length

  // Find next incomplete lesson
  const nextLesson = currentStageLessons.find(
    (l) => !progress.completedLessons.includes(l.id)
  )

  const totalLessons = allLessons.length
  const completedTotal = progress.completedLessons.length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Welcome back!</h1>
          <p className="text-[var(--color-text-secondary)]">
            Continue your Mandarin journey.
          </p>
        </div>
        <StreakCounter />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Continue Learning */}
        {nextLesson && (
          <Card
            onClick={() => navigate(`/lesson/${nextLesson.id}`)}
            className="border-l-4"
            hoverable
          >
            <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">
              Continue Learning
            </p>
            <h3 className="font-semibold mb-1">{nextLesson.title}</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {nextLesson.titleChinese}
            </p>
          </Card>
        )}

        {/* Review Cards */}
        <Card
          onClick={() => navigate('/review')}
          className="border-l-4"
          hoverable
        >
          <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">
            Review
          </p>
          {dueCount > 0 ? (
            <>
              <h3 className="font-semibold text-[var(--color-primary)]">
                {dueCount} cards due
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {totalCards} total in your deck
              </p>
            </>
          ) : totalCards > 0 ? (
            <>
              <h3 className="font-semibold text-green-600">All caught up!</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {totalCards} cards in your deck
              </p>
            </>
          ) : (
            <>
              <h3 className="font-semibold">No cards yet</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Complete a lesson to start
              </p>
            </>
          )}
        </Card>
      </div>

      {/* Current Stage Progress */}
      {currentStage && (
        <Card className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: currentStage.color }}
              >
                {currentStage.order}
              </div>
              <div>
                <h3 className="font-semibold">Stage {currentStage.order}: {currentStage.title}</h3>
                <p className="text-xs text-[var(--color-text-secondary)]">{currentStage.titleChinese}</p>
              </div>
            </div>
            <Link
              to={`/stages/${currentStage.id}`}
              className="text-sm text-[var(--color-primary)] hover:underline"
            >
              View →
            </Link>
          </div>
          <ProgressBar
            value={completedInStage}
            max={currentStageLessons.length}
            color={currentStage.color}
          />
          <p className="text-xs text-[var(--color-text-secondary)] mt-2">
            {completedInStage} of {currentStageLessons.length} lessons completed
          </p>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card className="text-center">
          <p className="text-2xl font-bold">{completedTotal}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Lessons</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold">{totalCards}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Vocab Cards</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold">
            {totalLessons > 0 ? Math.round((completedTotal / totalLessons) * 100) : 0}%
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">Overall</p>
        </Card>
      </div>

      {/* All Stages Quick View */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">All Stages</h2>
          <Link to="/stages" className="text-sm text-[var(--color-primary)] hover:underline">
            View all →
          </Link>
        </div>
        <div className="space-y-2">
          {stages.slice(0, 3).map((stage) => {
            const lessons = getLessonsByStage(stage.id)
            const completed = lessons.filter((l) => progress.completedLessons.includes(l.id)).length
            return (
              <Link key={stage.id} to={`/stages/${stage.id}`} className="block">
                <Card hoverable className="!py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ backgroundColor: stage.color }}
                    >
                      {stage.order}
                    </div>
                    <span className="font-medium flex-1">{stage.title}</span>
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      {completed}/{lessons.length}
                    </span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
