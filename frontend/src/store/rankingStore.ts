import { create } from 'zustand'
import { Movie } from '../types'

interface RankingStore {
  /** Mirror of rankingEngine.rankedList — kept in sync after every insertion. */
  rankedList: Movie[]
  /** Called once the engine finishes placing a movie. */
  syncFromEngine: (list: Movie[]) => void
  /** Reset for dev/testing. */
  reset: () => void
}

export const useRankingStore = create<RankingStore>((set) => ({
  rankedList: [],

  syncFromEngine: (list) => set({ rankedList: list }),

  reset: () => set({ rankedList: [] }),
}))
