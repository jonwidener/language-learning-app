import { useParams, useNavigate, Link } from 'react-router-dom'
import { getStageById } from '@/data/stages'
import { getLessonsByStage } from '@/data/lessons'
import { useProgress } from '@/context/ProgressContext'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import ProgressBar from '@/components/ui/ProgressBar'

export default function StageDetailPage() {
  const { stageId } = useParams()
  const navigate = useNavigate()
  const { progress } = useProgress()

  const stage = getStageById(stageId ?? '')
  if (!stage) {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-secondary)]">Stage not found.</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/stages')}>
          Back to Stages
        </Button>
      </div>
    )
  }

  const lessons = getLessonsByStage(stage.id)
  const completedCount = lessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length

  return (
    <div>
      <button
        onClick={() => navigate('/stages')}
        className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-4 inline-flex items-center gap-1"
      >
        <span>←</span> All Stages
      </button>

      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
          style={{ backgroundColor: stage.color }}
        >
          {stage.order}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{stage.title}</h1>
          <span className="text-[var(--color-text-secondary)]">{stage.titleChinese}</span>
        </div>
      </div>

      <p className="text-[var(--color-text-secondary)] mb-4">{stage.description}</p>

      <div className="flex items-center gap-3 mb-6">
        <ProgressBar value={completedCount} max={lessons.length} color={stage.color} className="flex-1" />
        <span className="text-sm text-[var(--color-text-secondary)] whitespace-nowrap">
          {completedCount}/{lessons.length} complete
        </span>
      </div>

      <div className="space-y-3">
        {lessons.map((lesson, index) => {
          const isCompleted = progress.completedLessons.includes(lesson.id)
          const score = progress.lessonScores[lesson.id]

          return (
            <Link key={lesson.id} to={`/lesson/${lesson.id}`} className="block">
              <Card hoverable>
                <div className="flex items-center gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0"
                    style={{
                      backgroundColor: isCompleted ? stage.color : 'var(--color-bg-secondary)',
                      color: isCompleted ? 'white' : 'var(--color-text-secondary)',
                    }}
                  >
                    {isCompleted ? '✓' : index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{lesson.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] truncate">
                      {lesson.description}
                    </p>
                  </div>
                  {score && (
                    <span className="text-sm font-medium" style={{ color: stage.color }}>
                      {Math.round((score.score / score.totalQuestions) * 100)}%
                    </span>
                  )}
                </div>
              </Card>
            </Link>
          )
        })}
      </div>

      {lessons.length === 0 && (
        <Card className="text-center py-8">
          <p className="text-[var(--color-text-secondary)]">
            Lessons for this stage are coming soon!
          </p>
        </Card>
      )}
    </div>
  )
}
