import { useProgress } from '@/context/ProgressContext'

export default function StreakCounter() {
  const { progress } = useProgress()
  const { currentStreak, longestStreak } = progress.streak

  return (
    <div className="flex items-center gap-3">
      <div className="text-center">
        <p className="text-3xl font-bold text-orange-500">
          {currentStreak}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">Day streak</p>
      </div>
      {longestStreak > 0 && longestStreak > currentStreak && (
        <div className="text-center pl-3 border-l border-[var(--color-border)]">
          <p className="text-lg font-semibold text-[var(--color-text-secondary)]">
            {longestStreak}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">Best</p>
        </div>
      )}
    </div>
  )
}
