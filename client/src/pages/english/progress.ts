import { useEffect, useState } from 'react'
import { api } from '../../api'
import type { BusinessPhrase } from '../../data/businessEnglish'
import type { PhraseScore } from '../../types'

export type Scores = Record<string, PhraseScore>

// Loads this person's scores, and saves each answer. Studying still works if the server can't be reached.
export function useScores() {
  const [scores, setScores] = useState<Scores>({})
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    api.getEnglishProgress().then(setScores).catch(() => setOffline(true))
  }, [])

  function record(id: string, correct: boolean) {
    api.recordEnglishAnswer(id, correct)
      .then(score => { setScores(s => ({ ...s, [id]: score })); setOffline(false) })
      .catch(() => setOffline(true))
  }

  return { scores, record, offline }
}

// Misses outweigh right answers, so phrases she finds hard come back more often.
const weight = (score?: PhraseScore) => Math.max(0.2, 1 + 2 * (score?.incorrect ?? 0) - 0.4 * (score?.correct ?? 0))

export function pickPhrase(phrases: BusinessPhrase[], scores: Scores, currentId?: string): BusinessPhrase {
  const pool = phrases.length > 1 ? phrases.filter(p => p.id !== currentId) : phrases
  let roll = Math.random() * pool.reduce((sum, p) => sum + weight(scores[p.id]), 0)
  for (const p of pool) {
    roll -= weight(scores[p.id])
    if (roll <= 0) return p
  }
  return pool[pool.length - 1]
}
