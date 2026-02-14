import { useCallback } from 'react'
import { db } from '@/lib/storage/db'
import { sm2, getNextReviewDate } from '@/lib/srs/sm2'
import { getVocabularyByIds, getGrammarById } from '@/data/lessons'
import type { SRSCard, ReviewGrade, ReviewRecord } from '@/types/srs'
import type { VocabularyItem, GrammarPoint } from '@/types/curriculum'

function createVocabCard(vocab: VocabularyItem): Omit<SRSCard, 'id'> {
  return {
    sourceId: vocab.id,
    cardType: 'vocabulary',
    front: {
      primary: vocab.character,
      secondary: vocab.pinyin,
    },
    back: {
      primary: vocab.meaning,
      secondary: vocab.partOfSpeech,
      tertiary: vocab.exampleSentences[0]?.chinese,
    },
    interval: 0,
    repetition: 0,
    efactor: 2.5,
    nextReviewDate: new Date().toISOString().split('T')[0],
    lastReviewDate: null,
    suspended: false,
    createdAt: new Date().toISOString(),
  }
}

function createGrammarCard(grammar: GrammarPoint): Omit<SRSCard, 'id'> {
  return {
    sourceId: grammar.id,
    cardType: 'grammar',
    front: {
      primary: grammar.pattern,
      secondary: grammar.patternChinese,
    },
    back: {
      primary: grammar.explanation,
      secondary: grammar.examples[0]?.chinese,
      tertiary: grammar.examples[0]?.english,
    },
    interval: 0,
    repetition: 0,
    efactor: 2.5,
    nextReviewDate: new Date().toISOString().split('T')[0],
    lastReviewDate: null,
    suspended: false,
    createdAt: new Date().toISOString(),
  }
}

export function useSRS() {
  const createCardsForLesson = useCallback(async (vocabIds: string[], grammarIds: string[]) => {
    const existingSourceIds = new Set(
      (await db.srsCards.toArray()).map((c) => c.sourceId)
    )

    const vocabItems = getVocabularyByIds(vocabIds)
    const newVocabCards = vocabItems
      .filter((v) => !existingSourceIds.has(v.id))
      .map(createVocabCard)

    const newGrammarCards = grammarIds
      .map((id) => getGrammarById(id))
      .filter((g): g is GrammarPoint => g !== undefined && !existingSourceIds.has(g.id))
      .map(createGrammarCard)

    const allNewCards = [...newVocabCards, ...newGrammarCards]
    if (allNewCards.length > 0) {
      await db.srsCards.bulkAdd(allNewCards)
    }

    return allNewCards.length
  }, [])

  const reviewCard = useCallback(async (card: SRSCard, grade: ReviewGrade) => {
    const result = sm2(
      { interval: card.interval, repetition: card.repetition, efactor: card.efactor },
      grade
    )

    const today = new Date().toISOString().split('T')[0]

    const reviewRecord: Omit<ReviewRecord, 'id'> = {
      cardId: card.id!,
      grade,
      previousInterval: card.interval,
      newInterval: result.interval,
      previousEfactor: card.efactor,
      newEfactor: result.efactor,
      reviewedAt: new Date().toISOString(),
    }

    await db.transaction('rw', db.srsCards, db.reviewHistory, async () => {
      await db.srsCards.update(card.id!, {
        interval: result.interval,
        repetition: result.repetition,
        efactor: result.efactor,
        nextReviewDate: getNextReviewDate(result.interval),
        lastReviewDate: today,
      })
      await db.reviewHistory.add(reviewRecord)
    })

    return result
  }, [])

  const addVocabularyCard = useCallback(async (vocab: VocabularyItem) => {
    const existing = await db.srsCards.where('sourceId').equals(vocab.id).first()
    if (existing) return false

    await db.srsCards.add(createVocabCard(vocab))
    return true
  }, [])

  return { createCardsForLesson, reviewCard, addVocabularyCard }
}
