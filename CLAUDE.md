# CLAUDE.md — Personal Movie Ranking App (Mobile)

## One-Line Summary

A mobile app (iOS/Android) that builds your personal all-time movie ranking by asking "is this better than X?" instead of assigning scores.

---

## Project Architecture

Frontend folder should contain all UI related codes
Backend folder will contain all api logic that must be screte in user side

## LOGS

for everytime when day is wrap up. or when i say wrap up, then create .md with date.md log saying what has been done in simple summary so i can garb it quickly.

### Reference Docs — read these before making changes

Files | Purpose

| [mds/ARCHITECTURE.md](mds/ARCHITECTURE.md) | Stack choices, folder responsibilities, data flow, and the step-by-step process for adding new features |
| [mds/CONVENTIONS.md](mds/CONVENTIONS.md) | Naming conventions (casing per type), folder structure for React Native / Next.js / Express, component patterns, API response shape, and formatting rules |
| [mds/SCHEMA.md](mds/SCHEMA.md) | Database type, table definitions, column types, relationships, enums, and DB-level constraints |
| [mds/SECURITY.md](mds/SECURITY.md) | Security baseline: secrets management, input validation, rate limiting, auth rules, and logging requirements |

### UI Reference Images — use for visual context

### Folder Structure

```
movie_ranking/
├── frontend/src/
│   ├── screens/          ← Full screens (HomeScreen, RankingScreen, ComparisonScreen)
│   ├── components/
│   │   ├── ui/           ← Reusable base components (Button, Card, Modal)
│   │   └── features/     ← Feature-specific components (MovieCard, ComparisonPrompt)
│   ├── navigation/       ← Stack/tab navigators (AppNavigator, AuthStack)
│   ├── hooks/            ← Custom hooks (useRanking, useMovieSearch)
│   ├── store/            ← Global state (context or zustand slices)
│   ├── services/         ← API calls (movieService, rankingService)
│   ├── utils/            ← Pure helpers (binarySearch, formatTitle)
│   └── constants/        ← App-wide constants (CATEGORIES, API_TIMEOUT)
│
└── backend/src/
    ├── routes/           ← Route definitions (movieRoutes, rankingRoutes)
    ├── controllers/      ← Thin request handlers (movieController, rankingController)
    ├── middleware/        ← Auth, validation, rate limiting
    ├── services/         ← Business logic (rankingService, comparisonService)
    ├── models/           ← DB queries (movieModel, rankingModel)
    └── utils/            ← Shared helpers (formatResponse, logger)
```

### How to use this during prompts

- **Building a new screen or component** → read `CONVENTIONS.md` (structure + patterns) + `ARCHITECTURE.md` (folder placement + feature steps)
- **Touching the database** → read `SCHEMA.md` first; follow column/table naming from `CONVENTIONS.md`
- **Adding an API route or backend logic** → read `ARCHITECTURE.md` (data flow) + `CONVENTIONS.md` (API conventions) + `SECURITY.md` (auth + validation rules)
- **Matching the UI** → open the relevant image in `ref images/` for visual reference
- For before every commit - check the security.md to make sure it meets all standard

## Core Mechanic

- Main page is movie pool where all movies (via api) are displayed
- When user clicks a movie to add to their list
- First it will prompt user how was movie in 3 category (Great/Good/Bad) (Green/Yellow/Red)
- Then with the ranking algorithm, USER will compare few times with other movies that are in near ranking category
- user gives no specific score, but algorithm calculates it and place them on the ranking list
- user can track their ranking list

---

## Platform

- **Expo (React Native)** — managed workflow, TypeScript
- Target: iOS + Android via Expo Go during development
- Bootstrapped with `create-expo-app --template blank-typescript`
- Run with: `npx expo start --clear` (requires nvm node v22 in PATH)

---

## MVP Features

| Feature         | Description                               |
| --------------- | ----------------------------------------- |
| Add Movie       | Search & select a movie (no manual input) |
| Comparison Flow | 3–5 binary questions to place the movie   |
| Ranked List     | View Top 10 / 30 / 50 / All               |

## Explicitly Out of Scope

- Web version
- Watch date logging
- Manual tier assignment
- Numeric ratings or stars

---

## Ranking Algorithm

**Binary Search Placement** — compare against middle-ranked movie, narrow range until position found. O(log N) — scales well as list grows.

**Future:** Elo-based scoring for dynamic updates.

---

## UX Principles

1. Binary decisions only — "better than X?" not "rate this"
2. Max 3–5 comparisons per movie — prevent fatigue
3. No absolute judgment — relative only
4. Native mobile feel — swipe gestures, smooth transitions
5. Rankings update over time as taste evolves

---

## Future Direction

- AI recommendations: "This is similar to your top 5"
- Expand to restaurants, cafes, travel experiences
- The real product = a **personal taste profile engine**
