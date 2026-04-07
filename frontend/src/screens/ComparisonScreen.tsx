import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { COLORS, CATEGORIES } from '../constants'
import { Movie } from '../types'
import { ComparisonCard } from '../components/features/ComparisonCard'
import { RootStackParams } from '../navigation/AppNavigator'
import { rankingEngine } from '../utils/rankingEngine'
import { calcScore } from '../utils/scoring'
import { useRankingStore } from '../store/rankingStore'

type NavProp = NativeStackNavigationProp<RootStackParams>
type RoutePropType = RouteProp<RootStackParams, 'Comparison'>

export const ComparisonScreen = () => {
  const navigation = useNavigation<NavProp>()
  const route = useRoute<RoutePropType>()
  const syncFromEngine = useRankingStore((s) => s.syncFromEngine)

  const { movie } = route.params

  // Comparison state lives here — updates in place without re-navigating
  const [challenger, setChallenger] = useState<Movie>(route.params.challenger)
  const [step, setStep] = useState(route.params.step)
  const [total, setTotal] = useState(route.params.total)

  const finish = () => {
    syncFromEngine(rankingEngine.getRankedList())
    navigation.popToTop()
  }

  const handleVote = (newMovieWon: boolean) => {
    const result = rankingEngine.resolve(newMovieWon)
    if (result.done) {
      finish()
    } else {
      setChallenger(result.challenger)
      setStep(result.step)
      setTotal(result.total)
    }
  }

  const handleSkip = () => {
    // Treat as "too tough" — resolve as a tie (challenger wins by default)
    handleVote(false)
  }

  // Score shown on the challenger card
  const challengerRankIndex = rankingEngine.getRankedList().findIndex(
    (m) => m.id === challenger.id
  )
  const challengerScore = calcScore(
    challengerRankIndex >= 0 ? challengerRankIndex : 0,
    challenger.category
  )

  // Progress pips
  const pips = Array.from({ length: total }, (_, i) => i + 1)

  // Category color for the new movie's label
  const categoryColor = movie.category ? CATEGORIES[movie.category].color : COLORS.primary

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.progressRow}>
          {pips.map((p) => (
            <View
              key={p}
              style={[styles.pip, p <= step && { backgroundColor: categoryColor }]}
            />
          ))}
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.popToTop()}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Category label */}
      <View style={styles.categoryRow}>
        <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '22' }]}>
          <Text style={[styles.categoryLabel, { color: categoryColor }]}>
            {movie.category ? CATEGORIES[movie.category].label : ''}
          </Text>
        </View>
        <Text style={styles.stepLabel}>Step {step} of {total}</Text>
      </View>

      {/* Comparison cards */}
      <View style={styles.body}>
        <ComparisonCard
          movieA={movie}
          movieB={{ ...challenger, score: challengerScore }}
          onPickA={() => handleVote(true)}
          onPickB={() => handleVote(false)}
        />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.actionLabel}>Undo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleSkip}>
          <Text style={styles.actionLabel}>Too tough</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleSkip}>
          <Text style={styles.actionLabel}>Skip</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  pip: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.border,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: { fontSize: 15, color: COLORS.textSecondary, fontWeight: '600' },

  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  stepLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  body: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  actionBtn: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  actionLabel: { fontSize: 13, fontWeight: '500', color: COLORS.textSecondary },
})
