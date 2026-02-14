import { useState, useMemo } from 'react'
import clsx from 'clsx'
import type { CharacterPinyinMatchExercise } from '@/types/exercise'
import { shuffle } from '@/utils/shuffle'
import Button from '@/components/ui/Button'

interface Props {
  exercise: CharacterPinyinMatchExercise
  onAnswer: (correct: boolean, answer: string) => void
}

export default function CharacterPinyinMatch({ exercise, onAnswer }: Props) {
  const shuffledPinyin = useMemo(() => shuffle(exercise.pairs.map((p) => p.pinyin)), [exercise])
  const [matches, setMatches] = useState<Record<string, string>>({})
  const [selectedChar, setSelectedChar] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)

  const handleCharClick = (char: string) => {
    if (revealed) return
    setSelectedChar(char === selectedChar ? null : char)
  }

  const handlePinyinClick = (pinyin: string) => {
    if (revealed || !selectedChar) return
    setMatches((prev) => ({ ...prev, [selectedChar]: pinyin }))
    setSelectedChar(null)
  }

  const handleSubmit = () => {
    setRevealed(true)
  }

  const handleNext = () => {
    const correctCount = exercise.pairs.filter(
      (pair) => matches[pair.character] === pair.pinyin
    ).length
    const allCorrect = correctCount === exercise.pairs.length
    onAnswer(allCorrect, `${correctCount}/${exercise.pairs.length}`)
  }

  const isMatchedPinyin = (pinyin: string) =>
    Object.values(matches).includes(pinyin)

  const getMatchResult = (char: string) => {
    if (!revealed) return null
    const pair = exercise.pairs.find((p) => p.character === char)
    return matches[char] === pair?.pinyin ? 'correct' : 'incorrect'
  }

  const allMatched = Object.keys(matches).length === exercise.pairs.length

  return (
    <div>
      <p className="text-center text-[var(--color-text-secondary)] mb-4">
        {exercise.prompt}
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
            Characters
          </p>
          {exercise.pairs.map((pair) => (
            <button
              key={pair.character}
              onClick={() => handleCharClick(pair.character)}
              className={clsx(
                'w-full px-4 py-3 rounded-lg border-2 text-xl font-medium transition-all',
                selectedChar === pair.character && 'border-[var(--color-primary)] bg-red-50 dark:bg-red-950',
                selectedChar !== pair.character && !matches[pair.character] && 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]',
                matches[pair.character] && !revealed && 'border-blue-300 bg-blue-50 dark:bg-blue-950',
                revealed && getMatchResult(pair.character) === 'correct' && 'border-green-500 bg-green-50 dark:bg-green-950',
                revealed && getMatchResult(pair.character) === 'incorrect' && 'border-red-500 bg-red-50 dark:bg-red-950',
              )}
              disabled={revealed}
            >
              {pair.character}
              {matches[pair.character] && (
                <span className="text-sm ml-2 text-[var(--color-text-secondary)]">
                  → {matches[pair.character]}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
            Pinyin
          </p>
          {shuffledPinyin.map((pinyin) => (
            <button
              key={pinyin}
              onClick={() => handlePinyinClick(pinyin)}
              className={clsx(
                'w-full px-4 py-3 rounded-lg border-2 text-base transition-all',
                isMatchedPinyin(pinyin) && 'opacity-40 cursor-not-allowed',
                !isMatchedPinyin(pinyin) && selectedChar && 'border-[var(--color-border)] hover:border-[var(--color-primary)] cursor-pointer',
                !isMatchedPinyin(pinyin) && !selectedChar && 'border-[var(--color-border)]',
              )}
              disabled={revealed || isMatchedPinyin(pinyin)}
            >
              {pinyin}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        {!revealed ? (
          <Button onClick={handleSubmit} disabled={!allMatched}>
            Check Answer
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Continue →
          </Button>
        )}
      </div>
    </div>
  )
}
