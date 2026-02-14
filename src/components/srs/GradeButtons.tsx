import type { ReviewGrade } from '@/types/srs'
import { GRADE_LABELS, GRADE_COLORS } from '@/lib/srs/sm2'

interface Props {
  onGrade: (grade: ReviewGrade) => void
  disabled?: boolean
}

const grades: ReviewGrade[] = [1, 3, 4, 5]

export default function GradeButtons({ onGrade, disabled }: Props) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {grades.map((grade) => (
        <button
          key={grade}
          onClick={() => onGrade(grade)}
          disabled={disabled}
          className="flex flex-col items-center gap-1 px-3 py-3 rounded-lg border-2 text-sm font-medium transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            borderColor: GRADE_COLORS[grade],
            color: GRADE_COLORS[grade],
          }}
        >
          {GRADE_LABELS[grade]}
        </button>
      ))}
    </div>
  )
}
