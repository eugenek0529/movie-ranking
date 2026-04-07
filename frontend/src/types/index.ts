export type Category = 'great' | 'good' | 'bad'

export interface Movie {
  id: string
  title: string
  year: number
  genre: string
  rank?: number
  category?: Category
  score?: number
}
