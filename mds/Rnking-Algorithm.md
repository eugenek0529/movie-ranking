# Ranking Algorithm — Binary Search Insertion with Sentiment Seeding

## Overview

A ranked list is built through pairwise comparisons using binary search insertion.
A sentiment pre-filter constrains each insertion to a relevant band, reducing comparisons and improving placement accuracy.

## Full Flow

### 1. User selects an item to rank

### 2. Sentiment seed

User rates the item with one of three choices:

| Choice | Score Band | List Band    |
| ------ | ---------- | ------------ |
| Good   | 7.0 – 10.0 | Top third    |
| Okay   | 4.0 – 6.9  | Middle third |
| Bad    | 2.0 – 3.9  | Bottom third |

This maps to a `low` / `high` index range within the current ranked list.

### 3. Binary search insertion

Within the band:

1. Compare new item vs. item at `mid = floor((low + high) / 2)`
2. New item preferred → `high = mid - 1`
3. Challenger preferred → `low = mid + 1`
4. Repeat until `low > high` → insert at resolved position

Max comparisons per insertion: `ceil(log2(band_size))` — typically 1–2.

### 4. Score assignment

Score is derived from rank position, clamped to the sentiment band:

```
raw   = max(2.0, 10.0 - index × 0.25)
score = clamp(raw, band.min, band.max)
```

Each rank step costs **0.25 points**, so scores are stable as the list grows.
Displacing from rank 1 to rank 2 costs 0.25 — not a cliff drop.

## Score Color Tiers

| Range      | Color  |
| ---------- | ------ |
| 7.0 – 10.0 | Green  |
| 4.0 – 6.9  | Orange |
| 2.0 – 3.9  | Red    |

## Edge Cases

- **First item**: auto-placed at rank 1, no comparison needed.
- **Band of size 1**: no comparison needed, item placed at that position.
- **Band boundaries**: clamped to valid list indices before search begins.

## Key Properties

- **No Elo, no numeric rating input** — rank = position in ordered list
- **Sentiment gates comparisons** — avoids meaningless matchups across quality tiers
- **Scale-agnostic** — works with 10 items or 10,000; step size (0.25) is fixed, not relative to pool size
- **Stable scores** — adding new items nudges existing scores by at most 0.25 per displaced rank
