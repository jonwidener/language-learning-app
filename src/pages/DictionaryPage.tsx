import { useState, useMemo } from 'react'
import { allVocabulary } from '@/data/lessons'
import { stages } from '@/data/stages'
import { useSRS } from '@/hooks/useSRS'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import CharacterDisplay from '@/components/chinese/CharacterDisplay'
import PinyinText from '@/components/chinese/PinyinText'
import type { VocabularyItem } from '@/types/curriculum'

export default function DictionaryPage() {
  const { addVocabularyCard } = useSRS()
  const [query, setQuery] = useState('')
  const [stageFilter, setStageFilter] = useState<string>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set())

  const filtered = useMemo(() => {
    let items = allVocabulary

    if (stageFilter !== 'all') {
      items = items.filter((v) => v.stageId === stageFilter)
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      items = items.filter(
        (v) =>
          v.character.includes(q) ||
          v.pinyin.toLowerCase().includes(q) ||
          v.pinyinNumbered.toLowerCase().includes(q) ||
          v.meaning.toLowerCase().includes(q) ||
          v.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    return items
  }, [query, stageFilter])

  const handleAddToSRS = async (vocab: VocabularyItem) => {
    const added = await addVocabularyCard(vocab)
    if (added) {
      setAddedIds((prev) => new Set(prev).add(vocab.id))
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Dictionary</h1>
      <p className="text-[var(--color-text-secondary)] mb-4">
        {allVocabulary.length} vocabulary items
      </p>

      {/* Search */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by character, pinyin, or English..."
          className="flex-1 px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none text-sm"
        />
      </div>

      {/* Stage Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        <button
          onClick={() => setStageFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
            stageFilter === 'all'
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
          }`}
        >
          All Stages
        </button>
        {stages.filter((s) => s.lessonIds.length > 0).map((stage) => (
          <button
            key={stage.id}
            onClick={() => setStageFilter(stage.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              stageFilter === stage.id
                ? 'text-white'
                : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
            style={stageFilter === stage.id ? { backgroundColor: stage.color } : undefined}
          >
            {stage.title}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <Card className="text-center py-8">
          <p className="text-[var(--color-text-secondary)]">
            {query ? 'No results found.' : 'No vocabulary in this stage yet.'}
          </p>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((vocab) => {
            const isExpanded = expandedId === vocab.id

            return (
              <Card
                key={vocab.id}
                onClick={() => setExpandedId(isExpanded ? null : vocab.id)}
                className="cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <CharacterDisplay
                    character={vocab.character}
                    pinyin={vocab.pinyin}
                    meaning=""
                    tones={vocab.tones}
                    size="md"
                    className="min-w-[60px]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{vocab.meaning}</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {vocab.partOfSpeech}
                    </p>
                  </div>
                  <span className="text-xs text-[var(--color-text-secondary)] shrink-0">
                    {isExpanded ? '▲' : '▼'}
                  </span>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[var(--color-border)]" onClick={(e) => e.stopPropagation()}>
                    {vocab.exampleSentences.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
                          Examples
                        </p>
                        {vocab.exampleSentences.map((ex, i) => (
                          <div key={i} className="mb-2">
                            <PinyinText character={ex.chinese} pinyin={ex.pinyin} size="sm" />
                            <p className="text-sm text-[var(--color-text-secondary)]">{ex.english}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {vocab.tags.length > 0 && (
                      <div className="flex gap-1.5 flex-wrap mb-3">
                        {vocab.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-xs rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleAddToSRS(vocab)}
                      disabled={addedIds.has(vocab.id)}
                    >
                      {addedIds.has(vocab.id) ? 'Added to SRS' : 'Add to SRS'}
                    </Button>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
