import type { Tone } from '@/types/curriculum'

const toneMarks: Record<string, string[]> = {
  a: ['ā', 'á', 'ǎ', 'à', 'a'],
  e: ['ē', 'é', 'ě', 'è', 'e'],
  i: ['ī', 'í', 'ǐ', 'ì', 'i'],
  o: ['ō', 'ó', 'ǒ', 'ò', 'o'],
  u: ['ū', 'ú', 'ǔ', 'ù', 'u'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
}

const toneMarkToNumber: Record<string, { base: string; tone: Tone }> = {}
for (const [base, marks] of Object.entries(toneMarks)) {
  marks.forEach((mark, index) => {
    if (mark !== base) {
      toneMarkToNumber[mark] = { base, tone: (index + 1) as Tone }
    }
  })
}

export function detectToneFromPinyin(pinyin: string): Tone {
  for (const char of pinyin) {
    if (toneMarkToNumber[char]) {
      return toneMarkToNumber[char].tone
    }
  }
  return 5
}

export function splitPinyinSyllables(pinyin: string): string[] {
  return pinyin.trim().split(/\s+/)
}

export function getPinyinTones(pinyin: string): Tone[] {
  return splitPinyinSyllables(pinyin).map(detectToneFromPinyin)
}
