import type { Tone } from '@/types/curriculum'
import { getToneColor } from '@/utils/tone'
import { useSettings } from '@/context/SettingsContext'
import ToneColorizer from './ToneColorizer'

interface CharacterDisplayProps {
  character: string
  pinyin: string
  meaning: string
  tones: Tone[]
  size?: 'md' | 'lg' | 'xl'
  className?: string
}

const sizeClasses = {
  md: 'text-4xl',
  lg: 'text-6xl',
  xl: 'text-8xl',
}

export default function CharacterDisplay({
  character,
  pinyin,
  meaning,
  tones,
  size = 'lg',
  className = '',
}: CharacterDisplayProps) {
  const { settings } = useSettings()
  const primaryTone = tones[0] ?? 5

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <span
        className={`${sizeClasses[size]} font-bold`}
        style={{ color: getToneColor(primaryTone) }}
      >
        {character}
      </span>
      {settings.showPinyin && (
        <ToneColorizer pinyin={pinyin} className="text-lg font-medium" />
      )}
      <span className="text-[var(--color-text-secondary)] text-sm">{meaning}</span>
    </div>
  )
}
