import { useState } from 'react'
import clsx from 'clsx'
import type { SRSCard } from '@/types/srs'

interface Props {
  card: SRSCard
  onFlip?: () => void
}

export default function FlashCard({ card, onFlip }: Props) {
  const [flipped, setFlipped] = useState(false)

  const handleFlip = () => {
    setFlipped(!flipped)
    if (!flipped) onFlip?.()
  }

  return (
    <div
      className="perspective-1000 w-full cursor-pointer"
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === ' ' && handleFlip()}
      aria-label={flipped ? 'Click to see front' : 'Click to reveal answer'}
    >
      <div
        className={clsx(
          'relative preserve-3d transition-transform duration-500 min-h-[250px]',
          flipped && 'rotate-y-180'
        )}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden rounded-xl border-2 border-[var(--color-border)] bg-[var(--color-card)] p-8 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold mb-4">{card.front.primary}</span>
          {card.front.secondary && (
            <span className="text-lg text-[var(--color-text-secondary)]">
              {card.front.secondary}
            </span>
          )}
          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">
            Tap to reveal
          </p>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border-2 border-[var(--color-border)] bg-[var(--color-card)] p-8 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold mb-2">{card.back.primary}</span>
          {card.back.secondary && (
            <span className="text-base text-[var(--color-text-secondary)] mb-2">
              {card.back.secondary}
            </span>
          )}
          {card.back.tertiary && (
            <span className="text-sm text-[var(--color-text-secondary)] mt-2">
              {card.back.tertiary}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
