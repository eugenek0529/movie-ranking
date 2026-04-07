import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { COLORS, POSTER_PALETTE } from '../constants'
import { Category } from '../types'
import { CategoryPrompt } from '../components/features/CategoryPrompt'
import { RootStackParams } from '../navigation/AppNavigator'
import { rankingEngine } from '../utils/rankingEngine'
import { getBand } from '../utils/scoring'
import { useRankingStore } from '../store/rankingStore'

type NavProp = NativeStackNavigationProp<RootStackParams>
type RoutePropType = RouteProp<RootStackParams, 'Category'>

const posterColor = (id: string) =>
  POSTER_PALETTE[parseInt(id) % POSTER_PALETTE.length]

export const CategoryScreen = () => {
  const navigation = useNavigation<NavProp>()
  const route = useRoute<RoutePropType>()
  const { movie } = route.params
  const syncFromEngine = useRankingStore((s) => s.syncFromEngine)

  const handleSelect = (category: Category) => {
    const currentList = rankingEngine.getRankedList()
    const n = currentList.length
    const { low, high } = getBand(category, n)

    // Tag the movie with its category before insertion
    const taggedMovie = { ...movie, category }
    const result = rankingEngine.startInsertion(taggedMovie, low, high)

    if (result.done) {
      // List was empty or band was trivial — inserted immediately
      syncFromEngine(rankingEngine.getRankedList())
      navigation.popToTop()
    } else {
      // Need comparisons — go to comparison screen
      navigation.replace('Comparison', {
        movie: taggedMovie,
        challenger: result.challenger,
        step: result.step,
        total: result.total,
      })
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Poster */}
      <View style={[styles.poster, { backgroundColor: posterColor(movie.id) }]}>
        <Text style={styles.posterInitial}>{movie.title[0]}</Text>
      </View>

      {/* Film info */}
      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.meta}>{movie.year} · {movie.genre}</Text>
      </View>

      {/* Category picker */}
      <CategoryPrompt onSelect={handleSelect} />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { alignItems: 'flex-end', paddingHorizontal: 20, paddingTop: 8 },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: { fontSize: 15, color: COLORS.textSecondary, fontWeight: '600' },
  poster: {
    marginHorizontal: 24,
    marginTop: 16,
    height: 200,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  posterInitial: {
    fontSize: 80,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.2)',
  },
  info: { paddingHorizontal: 24, marginTop: 20 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.text, letterSpacing: -0.5 },
  meta: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
})
