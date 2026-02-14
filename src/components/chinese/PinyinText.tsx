import { useSettings } from '@/context/SettingsContext'
import ToneColorizer from './ToneColorizer'

interface PinyinTextProps {
  character: string
  pinyin: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: { char: 'text-base', pinyin: 'text-xs' },
  md: { char: 'text-xl', pinyin: 'text-sm' },
  lg: { char: 'text-3xl', pinyin: 'text-base' },
}

export default function PinyinText({ character, pinyin, className = '', size = 'md' }: PinyinTextProps) {
  const { settings } = useSettings()
  const styles = sizeClasses[size]

  return (
    <ruby className={`${styles.char} ${className}`}>
      {character}
      {settings.showPinyin && (
        <rp>(</rp>
      )}
      {settings.showPinyin && (
        <rt className={styles.pinyin}>
          <ToneColorizer pinyin={pinyin} />
        </rt>
      )}
      {settings.showPinyin && (
        <rp>)</rp>
      )}
    </ruby>
  )
}
