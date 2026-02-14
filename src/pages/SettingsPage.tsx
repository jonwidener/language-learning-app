import { useState, useRef } from 'react'
import { useSettings } from '@/context/SettingsContext'
import { useProgress } from '@/context/ProgressContext'
import { exportAllData, importAllData, resetAllData } from '@/lib/storage/db'
import type { ThemeMode, UserSettings } from '@/types/progress'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettings()
  const { resetProgress, setProgress } = useProgress()
  const [showResetModal, setShowResetModal] = useState(false)
  const [importStatus, setImportStatus] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = async () => {
    const data = await exportAllData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mandarin-app-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const text = await file.text()
      await importAllData(text)
      setImportStatus('Data imported successfully! Please refresh the page.')
      // Reload settings and progress from storage
      const stored = localStorage.getItem('mandarin-app-settings')
      if (stored) updateSettings(JSON.parse(stored))
      const progress = localStorage.getItem('mandarin-app-progress')
      if (progress) setProgress(JSON.parse(progress))
    } catch {
      setImportStatus('Import failed. Please check the file format.')
    }

    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleReset = async () => {
    await resetAllData()
    resetSettings()
    resetProgress()
    setShowResetModal(false)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      {/* Display Preferences */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Display</h2>
        <Card>
          <div className="space-y-5">
            {/* Show Pinyin */}
            <ToggleSetting
              label="Show Pinyin"
              description="Display pinyin above Chinese characters"
              checked={settings.showPinyin}
              onChange={(v) => updateSettings({ showPinyin: v })}
            />

            {/* Theme */}
            <div>
              <label className="block text-sm font-medium mb-1">Theme</label>
              <p className="text-xs text-[var(--color-text-secondary)] mb-2">
                Choose your preferred color scheme
              </p>
              <div className="flex gap-2">
                {(['light', 'dark', 'system'] as ThemeMode[]).map((theme) => (
                  <button
                    key={theme}
                    onClick={() => updateSettings({ theme })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                      settings.theme === theme
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div>
              <label className="block text-sm font-medium mb-1">Font Size</label>
              <div className="flex gap-2">
                {(['small', 'medium', 'large'] as UserSettings['fontSize'][]).map((size) => (
                  <button
                    key={size}
                    onClick={() => updateSettings({ fontSize: size })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                      settings.fontSize === size
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Study Preferences */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Study</h2>
        <Card>
          <div className="space-y-5">
            <NumberSetting
              label="Daily New Cards"
              description="Maximum new SRS cards per day"
              value={settings.dailyNewCards}
              min={1}
              max={50}
              onChange={(v) => updateSettings({ dailyNewCards: v })}
            />
            <NumberSetting
              label="Daily Review Limit"
              description="Maximum review cards per session"
              value={settings.dailyReviewLimit}
              min={10}
              max={200}
              onChange={(v) => updateSettings({ dailyReviewLimit: v })}
            />
          </div>
        </Card>
      </section>

      {/* Data Management */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Data</h2>
        <Card>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-1">Export Data</p>
              <p className="text-xs text-[var(--color-text-secondary)] mb-2">
                Download all your progress, SRS cards, and settings as a JSON file.
              </p>
              <Button variant="secondary" size="sm" onClick={handleExport}>
                Export Backup
              </Button>
            </div>

            <div className="border-t border-[var(--color-border)] pt-4">
              <p className="text-sm font-medium mb-1">Import Data</p>
              <p className="text-xs text-[var(--color-text-secondary)] mb-2">
                Restore from a previously exported backup file.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                Import Backup
              </Button>
              {importStatus && (
                <p className="text-sm mt-2 text-[var(--color-text-secondary)]">{importStatus}</p>
              )}
            </div>

            <div className="border-t border-[var(--color-border)] pt-4">
              <p className="text-sm font-medium mb-1 text-red-600">Reset All Data</p>
              <p className="text-xs text-[var(--color-text-secondary)] mb-2">
                Delete all progress, SRS cards, and settings. This cannot be undone.
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowResetModal(true)}
                className="!text-red-600 !border-red-300 hover:!bg-red-50 dark:hover:!bg-red-950"
              >
                Reset Everything
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Reset Confirmation Modal */}
      <Modal
        open={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset All Data?"
      >
        <p className="text-sm text-[var(--color-text-secondary)] mb-4">
          This will permanently delete all your progress, SRS cards, review history, and settings.
          This action cannot be undone. Consider exporting a backup first.
        </p>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={() => setShowResetModal(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleReset}
            className="!bg-red-600 hover:!bg-red-700"
          >
            Reset Everything
          </Button>
        </div>
      </Modal>
    </div>
  )
}

function ToggleSetting({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-[var(--color-text-secondary)]">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-[var(--color-primary)]' : 'bg-gray-300 dark:bg-gray-600'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}

function NumberSetting({
  label,
  description,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  description: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div>
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">{description}</p>
        </div>
        <span className="text-sm font-medium tabular-nums">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-primary)]"
      />
      <div className="flex justify-between text-xs text-[var(--color-text-secondary)]">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
