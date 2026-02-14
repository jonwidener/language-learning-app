import type { Exercise } from '@/types/exercise'
import MultipleChoice from './MultipleChoice'
import ToneIdentification from './ToneIdentification'
import CharacterPinyinMatch from './CharacterPinyinMatch'
import FillInBlank from './FillInBlank'
import TranslationExercise from './TranslationExercise'

interface Props {
  exercise: Exercise
  onAnswer: (correct: boolean, answer: string) => void
}

export default function ExerciseCard({ exercise, onAnswer }: Props) {
  switch (exercise.type) {
    case 'multiple-choice':
      return <MultipleChoice exercise={exercise} onAnswer={onAnswer} />
    case 'tone-identification':
      return <ToneIdentification exercise={exercise} onAnswer={onAnswer} />
    case 'character-pinyin-match':
      return <CharacterPinyinMatch exercise={exercise} onAnswer={onAnswer} />
    case 'fill-in-blank':
      return <FillInBlank exercise={exercise} onAnswer={onAnswer} />
    case 'translation':
      return <TranslationExercise exercise={exercise} onAnswer={onAnswer} />
  }
}
