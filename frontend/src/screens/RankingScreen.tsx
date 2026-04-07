import React, { useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, CATEGORIES } from '../constants'
import { Category } from '../types'
import { useRankingStore } from '../store/rankingStore'
import { calcScore } from '../utils/scoring'

const FILTERS = ['Top 10', 'Top 30', 'All'] as const
type Filter = typeof FILTERS[number]

const CATEGORY_COLOR: Record<Category, string> = {
  great: COLORS.great,
  good:  COLORS.good,
  bad:   COLORS.bad,
}

const CATEGORY_LABEL: Record<Category, string> = {
  great: 'Great',
  good:  'Good',
  bad:   'Bad',
}

export const RankingScreen = () => {
  const [filter, setFilter] = useState<Filter>('All')
  const rankedList = useRankingStore((s) => s.rankedList)

  const data =
    filter === 'Top 10' ? rankedList.slice(0, 10) :
    filter === 'Top 30' ? rankedList.slice(0, 30) :
    rankedList

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Rankings</Text>
          <Text style={styles.subtitle}>{rankedList.length} film{rankedList.length !== 1 ? 's' : ''} ranked</Text>
        </View>
      </View>

      {/* Filter chips */}
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}
            activeOpacity={0.75}
          >
            <Text style={[styles.chipLabel, filter === f && styles.chipLabelActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={data}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const globalIndex = rankedList.findIndex((m) => m.id === item.id)
          const color = item.category ? CATEGORY_COLOR[item.category] : COLORS.border
          const label = item.category ? CATEGORY_LABEL[item.category] : ''
          const score = calcScore(globalIndex, item.category)

          return (
            <View style={styles.row}>
              {/* Rank */}
              <Text style={styles.rank}>{globalIndex + 1}</Text>

              {/* Category accent bar */}
              <View style={[styles.bar, { backgroundColor: color }]} />

              {/* Film info */}
              <View style={styles.info}>
                <Text style={styles.movieTitle} numberOfLines={1}>{item.title}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.movieMeta}>{item.year} · {item.genre}</Text>
                  {label ? (
                    <View style={[styles.categoryPill, { backgroundColor: color + '22' }]}>
                      <Text style={[styles.categoryPillText, { color }]}>{label}</Text>
                    </View>
                  ) : null}
                </View>
              </View>

              {/* Score badge */}
              <View style={[styles.scoreBadge, { borderColor: color }]}>
                <Text style={[styles.scoreText, { color }]}>{score.toFixed(1)}</Text>
              </View>
            </View>
          )
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No films ranked yet</Text>
            <Text style={styles.emptyHint}>Go to Discover and add your first film</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: '400',
  },

  filters: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary,
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipLabelActive: { color: '#FFFFFF' },

  list: { paddingHorizontal: 16, paddingBottom: 32 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginVertical: 4,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  rank: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    width: 22,
    textAlign: 'center',
  },
  bar: {
    width: 3,
    height: 38,
    borderRadius: 2,
  },
  info: { flex: 1 },
  movieTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  movieMeta: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  categoryPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryPillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  scoreBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 13,
    fontWeight: '800',
  },

  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptyHint: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
})
