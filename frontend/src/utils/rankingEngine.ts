/**
 * rankingEngine.ts
 * Direct TypeScript port of ratingEngine.js.
 * Singleton module — owns the binary search state between screen transitions.
 */

import { Movie } from '../types'

export interface ComparisonState {
  done: false
  challenger: Movie
  challengerIndex: number
  step: number
  total: number
}

export interface DoneState {
  done: true
}

export type EngineResult = ComparisonState | DoneState

// ── Private state ──────────────────────────────────────────────────────────
let rankedList: Movie[] = []
let pendingMovie: Movie | null = null
let low = 0
let high = 0
let comparisonCount = 0
let totalComparisons = 0

// ── Helpers ────────────────────────────────────────────────────────────────
function nextComparison(): ComparisonState {
  const mid = Math.floor((low + high) / 2)
  comparisonCount++
  return {
    done: false,
    challenger: rankedList[mid],
    challengerIndex: mid,
    step: comparisonCount,
    total: totalComparisons,
  }
}

// ── Public API ─────────────────────────────────────────────────────────────

/**
 * Begin inserting `movie` into the ranked list.
 * `initLow` / `initHigh` narrow the search to a category band (from getBand).
 * Returns a DoneState immediately if the list is empty or the band is trivial.
 */
function startInsertion(movie: Movie, initLow?: number, initHigh?: number): EngineResult {
  pendingMovie = movie
  comparisonCount = 0

  if (rankedList.length === 0) {
    rankedList.push(movie)
    return { done: true }
  }

  low  = initLow  !== undefined ? initLow  : 0
  high = initHigh !== undefined ? initHigh : rankedList.length - 1
  low  = Math.max(0, low)
  high = Math.min(rankedList.length - 1, high)
  if (low > high) high = low

  totalComparisons = Math.ceil(Math.log2(high - low + 2))
  return nextComparison()
}

/**
 * Called after user picks a winner in a comparison.
 * `pendingWon = true`  → new movie is better → search upper half
 * `pendingWon = false` → challenger is better → search lower half
 */
function resolve(pendingWon: boolean): EngineResult {
  const mid = Math.floor((low + high) / 2)

  if (pendingWon) {
    high = mid - 1
  } else {
    low = mid + 1
  }

  if (low > high) {
    const insertAt = pendingWon ? mid : mid + 1
    rankedList.splice(insertAt, 0, pendingMovie!)
    pendingMovie = null
    return { done: true }
  }

  return nextComparison()
}

/** Returns a copy of the current ranked list. */
function getRankedList(): Movie[] {
  return [...rankedList]
}

/** Replaces the internal list — used to hydrate from Supabase in Phase 5. */
function setRankedList(list: Movie[]): void {
  rankedList = [...list]
}

function reset(): void {
  rankedList = []
  pendingMovie = null
  low = 0
  high = 0
  comparisonCount = 0
  totalComparisons = 0
}

export const rankingEngine = {
  startInsertion,
  resolve,
  getRankedList,
  setRankedList,
  reset,
}
