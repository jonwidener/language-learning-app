import type { Tone } from '@/types/curriculum'
import { getToneColor } from '@/utils/tone'
import { detectToneFromPinyin, splitPinyinSyllables } from '@/utils/pinyin'

interface ToneColorizerProps {
  pinyin: string
  className?: string
}

export default function ToneColorizer({ pinyin, className = '' }: ToneColorizerProps) {
  const syllables = splitPinyinSyllables(pinyin)

  return (
    <span className={className}>
      {syllables.map((syllable, i) => {
        const tone: Tone = detectToneFromPinyin(syllable)
        return (
          <span key={i} style={{ color: getToneColor(tone) }}>
            {syllable}
            {i < syllables.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </span>
  )
}
