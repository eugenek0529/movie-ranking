/**
 * scoring.ts
 * Ported from app.js — category band mapping and score calculation.
 */

import { Category } from '../types'

interface Band {
  low: number
  high: number
}

const SCORE_BAND: Record<Category, { min: number; max: number }> = {
  great: { min: 7.0, max: 10.0 },
  good:  { min: 4.0, max: 6.9 },
  bad:   { min: 2.0, max: 3.9 },
}

/**
 * Maps a category to a slice (low..high) of the existing ranked list.
 * Great → top third, Good → middle third, Bad → bottom third.
 */
export function getBand(category: Category, n: number): Band {
  if (n === 0) return { low: 0, high: 0 }
  const third = Math.floor(n / 3)
  if (category === 'great') return { low: 0, high: Math.max(0, third - 1) }
  if (category === 'good')  return { low: third, high: Math.max(third, Math.ceil((2 * n) / 3) - 1) }
  return { low: Math.ceil((2 * n) / 3), high: n - 1 }
}

/**
 * Calculates a display score from rank index + category.
 * Top-ranked great film → 10.0, bottom bad film → ~2.0.
 */
export function calcScore(index: number, category?: Category): number {
  const raw = Math.max(2.0, 10.0 - index * 0.25)
  if (!category) return parseFloat(raw.toFixed(1))
  const { min, max } = SCORE_BAND[category]
  return parseFloat(Math.min(max, Math.max(min, raw)).toFixed(1))
}
