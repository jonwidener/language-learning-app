import { useNavigate } from 'react-router-dom'
import { stages } from '@/data/stages'
import { useProgress } from '@/context/ProgressContext'
import { getLessonsByStage } from '@/data/lessons'
import ProgressBar from '@/components/ui/ProgressBar'

export default function StageMap() {
  const navigate = useNavigate()
  const { progress } = useProgress()

  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[var(--color-border)] md:left-8" />

      <div className="space-y-6">
        {stages.map((stage) => {
          const lessons = getLessonsByStage(stage.id)
          const completedCount = lessons.filter((l) =>
            progress.completedLessons.includes(l.id)
          ).length
          const isActive = progress.currentStageId === stage.id
          const isCompleted = completedCount === lessons.length && lessons.length > 0
          const isLocked = stage.order > (stages.find(s => s.id === progress.currentStageId)?.order ?? 1)

          return (
            <button
              key={stage.id}
              onClick={() => !isLocked && navigate(`/stages/${stage.id}`)}
              disabled={isLocked}
              className="relative flex items-start gap-4 w-full text-left group pl-2 md:pl-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div
                className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 text-sm font-bold shrink-0 transition-all md:w-12 md:h-12"
                style={{
                  borderColor: stage.color,
                  backgroundColor: isCompleted ? stage.color : 'var(--color-bg)',
                  color: isCompleted ? 'white' : stage.color,
                }}
              >
                {isCompleted ? '✓' : stage.order}
              </div>

              <div className="flex-1 pb-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                    {stage.title}
                  </h3>
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    {stage.titleChinese}
                  </span>
                  {isActive && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-[var(--color-primary)] dark:bg-red-950">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1 line-clamp-2">
                  {stage.description}
                </p>
                {lessons.length > 0 && (
                  <div className="mt-2 flex items-center gap-3">
                    <ProgressBar
                      value={completedCount}
                      max={lessons.length}
                      color={stage.color}
                      className="flex-1 max-w-48"
                      size="sm"
                    />
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      {completedCount}/{lessons.length} lessons
                    </span>
                  </div>
                )}
                {lessons.length === 0 && (
                  <span className="text-xs text-[var(--color-text-secondary)] mt-2 inline-block">
                    Coming soon
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
