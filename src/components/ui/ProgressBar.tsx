import clsx from 'clsx'

interface ProgressBarProps {
  value: number
  max: number
  color?: string
  className?: string
  showLabel?: boolean
  size?: 'sm' | 'md'
}

export default function ProgressBar({
  value,
  max,
  color = 'var(--color-primary)',
  className = '',
  showLabel = false,
  size = 'md',
}: ProgressBarProps) {
  const percent = max > 0 ? Math.round((value / max) * 100) : 0

  return (
    <div className={clsx('w-full', className)}>
      <div
        className={clsx(
          'w-full rounded-full bg-[var(--color-bg-secondary)] overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%`, backgroundColor: color }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-[var(--color-text-secondary)] mt-1">
          {percent}%
        </span>
      )}
    </div>
  )
}
