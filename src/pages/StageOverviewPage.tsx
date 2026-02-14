import StageMap from '@/components/progress/StageMap'

export default function StageOverviewPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Learning Stages</h1>
      <p className="text-[var(--color-text-secondary)] mb-6">
        Your path from zero to fluency in 6 stages.
      </p>
      <StageMap />
    </div>
  )
}
