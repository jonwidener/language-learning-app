import type { Tone } from '@/types/curriculum'

export const toneColors: Record<Tone, string> = {
  1: 'var(--color-tone-1)',
  2: 'var(--color-tone-2)',
  3: 'var(--color-tone-3)',
  4: 'var(--color-tone-4)',
  5: 'var(--color-tone-neutral)',
}

export const toneLabels: Record<Tone, string> = {
  1: '1st tone (flat)',
  2: '2nd tone (rising)',
  3: '3rd tone (dip)',
  4: '4th tone (falling)',
  5: 'Neutral tone',
}

export function getToneColor(tone: Tone): string {
  return toneColors[tone]
}

export function getToneFromPinyinNumbered(pinyinNumbered: string): Tone {
  const lastChar = pinyinNumbered.slice(-1)
  const num = parseInt(lastChar)
  if (num >= 1 && num <= 5) return num as Tone
  return 5
}
