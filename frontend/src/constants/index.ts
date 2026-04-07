import { Movie } from '../types'

export const COLORS = {
  // Design system — matched from reference images
  background: '#F8F9F9',
  surface:    '#FFFFFF',
  primary:    '#5ADACE',   // teal
  secondary:  '#2D3231',   // dark charcoal
  tertiary:   '#FFB967',   // warm amber
  text:       '#2D3231',
  textSecondary: '#8C9196',
  textLight:  '#FFFFFF',
  great:      '#5ADACE',
  good:       '#FFB967',
  bad:        '#E07070',
  border:     '#EAEEF0',
  chip:       '#EDF7F6',
  chipActive: '#2D3231',
} as const

export const CATEGORIES = {
  great: { label: 'Phenomenal', color: '#5ADACE', emoji: ':)' },
  good:  { label: 'Good',       color: '#FFB967', emoji: ':' },
  bad:   { label: 'Mehh',       color: '#E07070', emoji: ':(' },
} as const

// Richer, more cinematic poster colors
export const POSTER_PALETTE = [
  '#1A2744', '#3B1F2B', '#0F3D2E',
  '#2C1654', '#1E3A5F', '#3D1A1A',
  '#0D3347', '#2B2040', '#1C3426',
  '#4A2040', '#1F2D44', '#2E1F0F',
]

export const GENRES = ['All', 'Drama', 'Sci-Fi', 'Crime', 'Thriller', 'Action', 'Horror', 'Romance', 'War'] as const
export type Genre = typeof GENRES[number]

export const MOCK_POOL: Movie[] = [
  { id: '1',  title: 'The Godfather',                     year: 1972, genre: 'Crime'    },
  { id: '2',  title: 'Inception',                         year: 2010, genre: 'Sci-Fi'   },
  { id: '3',  title: 'Parasite',                          year: 2019, genre: 'Thriller' },
  { id: '4',  title: 'Interstellar',                      year: 2014, genre: 'Sci-Fi'   },
  { id: '5',  title: 'The Dark Knight',                   year: 2008, genre: 'Action'   },
  { id: '6',  title: 'Pulp Fiction',                      year: 1994, genre: 'Crime'    },
  { id: '7',  title: 'Forrest Gump',                      year: 1994, genre: 'Drama'    },
  { id: '8',  title: 'The Shawshank Redemption',          year: 1994, genre: 'Drama'    },
  { id: '9',  title: 'Goodfellas',                        year: 1990, genre: 'Crime'    },
  { id: '10', title: 'The Matrix',                        year: 1999, genre: 'Sci-Fi'   },
  { id: '11', title: "Schindler's List",                  year: 1993, genre: 'Drama'    },
  { id: '12', title: 'Fight Club',                        year: 1999, genre: 'Drama'    },
  { id: '13', title: 'Whiplash',                          year: 2014, genre: 'Drama'    },
  { id: '14', title: 'La La Land',                        year: 2016, genre: 'Romance'  },
  { id: '15', title: 'Get Out',                           year: 2017, genre: 'Horror'   },
  { id: '16', title: 'Hereditary',                        year: 2018, genre: 'Horror'   },
  { id: '17', title: 'Everything Everywhere All at Once', year: 2022, genre: 'Sci-Fi'   },
  { id: '18', title: 'Oppenheimer',                       year: 2023, genre: 'Drama'    },
  { id: '19', title: 'Saving Private Ryan',               year: 1998, genre: 'War'      },
  { id: '20', title: 'The Silence of the Lambs',          year: 1991, genre: 'Thriller' },
]

export const MOCK_RANKED: Movie[] = [
  { id: '5',  title: 'The Dark Knight',          year: 2008, genre: 'Action',   rank: 1, category: 'great' },
  { id: '2',  title: 'Inception',                year: 2010, genre: 'Sci-Fi',   rank: 2, category: 'great' },
  { id: '3',  title: 'Parasite',                 year: 2019, genre: 'Thriller', rank: 3, category: 'great' },
  { id: '7',  title: 'Forrest Gump',             year: 1994, genre: 'Drama',    rank: 4, category: 'good'  },
  { id: '13', title: 'Whiplash',                 year: 2014, genre: 'Drama',    rank: 5, category: 'good'  },
]
