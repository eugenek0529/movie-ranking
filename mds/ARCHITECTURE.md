# ARCHITECTURE.md

## Project Overview

CineRank is a personal movie ranking mobile app (iOS/Android) that builds your all-time film list through binary comparisons — "is this better than X?" — instead of assigning numeric scores.

---

## Stack

| Layer      | Technology                                         |
| ---------- | -------------------------------------------------- |
| Frontend   | Expo (React Native) — managed workflow, TypeScript |
| State      | Zustand (client-side store, no boilerplate)        |
| Navigation | React Navigation v6 — Native Stack + Bottom Tabs   |
| Backend    | Node.js / Express (Phase 4+)                       |
| Database   | Supabase (PostgreSQL + Auth) (Phase 5+)            |
| Movie Data | TMDB API (Phase 3+)                                |
| Hosting    | TBD                                                |

---

## System Overview

The frontend is a standalone Expo app that currently runs entirely on local state (Zustand + mock data). The backend and database layers are stubbed out and will be introduced in phases. The TMDB API will replace mock movie data in Phase 3. Supabase will replace in-memory ranking state in Phase 5 and provide auth and persistence.

---

## Folder Responsibilities

### Frontend (`frontend/`)

| Path                                         | Purpose                                                            |
| -------------------------------------------- | ------------------------------------------------------------------ |
| `App.tsx`                                    | Root entry — mounts GestureHandler, SafeAreaProvider, AppNavigator |
| `src/types/index.ts`                         | Shared TypeScript types: `Movie`, `Category`, `RankFilter`         |
| `src/constants/index.ts`                     | Design tokens (colors, categories), genre list, mock data          |
| `src/navigation/AppNavigator.tsx`            | Stack navigator (modal screens) + Bottom tab navigator             |
| `src/screens/DiscoverScreen.tsx`             | Movie pool — searchable grid with genre filter chips               |
| `src/screens/CategoryScreen.tsx`             | "How was it?" modal — Great / Good / Bad picker                    |
| `src/screens/ComparisonScreen.tsx`           | Binary comparison modal — side-by-side "vs" card                   |
| `src/screens/RankingScreen.tsx`              | Ranked list — Top 10 / 30 / All filter, score badges               |
| `src/components/ui/MovieCard.tsx`            | Poster card used in the Discover grid                              |
| `src/components/features/CategoryPrompt.tsx` | Three-circle category selector component                           |
| `src/components/features/ComparisonCard.tsx` | Side-by-side film picker component                                 |
| `src/store/rankingStore.ts`                  | Zustand store — holds ranked movie list, exposes `addMovie`        |

### Backend (`backend/`) — Phase 4+

| Path               | Purpose                                            |
| ------------------ | -------------------------------------------------- |
| `src/routes/`      | Route definitions (movieRoutes, rankingRoutes)     |
| `src/controllers/` | Thin request handlers                              |
| `src/middleware/`  | Auth, validation, rate limiting                    |
| `src/services/`    | Business logic (rankingService, comparisonService) |
| `src/models/`      | DB query layer (movieModel, rankingModel)          |
| `src/utils/`       | Shared helpers (formatResponse, logger)            |

---

## Data Flow (current — Phase 1)

```
User taps film (DiscoverScreen)
        ↓
Category modal (Great / Good / Bad)
        ↓
Comparison modal — binary search against existing ranked films
        ↓
addMovie() → Zustand rankingStore (in-memory)
        ↓
RankingScreen reads rankedMovies from store
```

### Future data flow (Phase 4–5)

```
User action → Frontend → Express API → Supabase DB
                                          ↓
                              Response back to Zustand store
```

---

## Design System

Defined in `src/constants/index.ts`. Matches the reference design (Beli-style):

| Token           | Value     | Use                                       |
| --------------- | --------- | ----------------------------------------- |
| `primary`       | `#5ADACE` | Teal — great category, active highlights  |
| `secondary`     | `#2D3231` | Charcoal — active chips, avatar, headings |
| `tertiary`      | `#FFB967` | Amber — good category                     |
| `background`    | `#F8F9F9` | App background                            |
| `surface`       | `#FFFFFF` | Cards, inputs                             |
| `text`          | `#2D3231` | Primary text                              |
| `textSecondary` | `#8C9196` | Metadata, labels                          |
| `great`         | `#5ADACE` | "I liked it" category color               |
| `good`          | `#FFB967` | "It was fine" category color              |
| `bad`           | `#E07070` | "Didn't like it" category color           |

---

## Ranking Algorithm (Phase 1 — stub, Phase 2 — full)

**Binary Search Placement** — when a user adds a movie:

1. User picks a category (Great / Good / Bad)
2. If category bucket is empty → insert directly at the boundary between categories
3. If bucket has films → binary search within that bucket: compare new film against the middle-ranked film, narrow range until position is found
4. Insert at final position, re-index all ranks

Complexity: O(log N) comparisons per insertion. Max ~3–5 comparisons for a list of 30 films.

**Future:** Elo-based re-scoring for dynamic updates after the list grows.

---

## Adding New Features

1. Define or update types in `src/types/index.ts`
2. Add any new constants or mock data in `src/constants/index.ts`
3. Build the component in `src/components/ui/` (reusable) or `src/components/features/` (feature-specific)
4. Build or update the screen in `src/screens/`
5. Wire navigation params in `src/navigation/AppNavigator.tsx` if a new screen is added
6. Update the store in `src/store/rankingStore.ts` if state changes are needed
7. Check `mds/SECURITY.md` before committing

---

## Out of Scope

- Web version
- Watch date logging
- Manual tier / star rating assignment
- Numeric ratings entered by the user
- CSS-in-JS libraries (stick to `StyleSheet.create`)
- Class components (functional + hooks only)
