import React, { useState, useCallback } from 'react'
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { COLORS, MOCK_POOL, GENRES, Genre } from '../constants'
import { Movie } from '../types'
import { MovieCard } from '../components/ui/MovieCard'
import { RootStackParams } from '../navigation/AppNavigator'

type NavProp = NativeStackNavigationProp<RootStackParams>

export const DiscoverScreen = () => {
  const navigation = useNavigation<NavProp>()
  const [search, setSearch] = useState('')
  const [activeGenre, setActiveGenre] = useState<Genre>('All')

  const filtered = MOCK_POOL.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase())
    const matchesGenre = activeGenre === 'All' || m.genre === activeGenre
    return matchesSearch && matchesGenre
  })

  const handlePress = useCallback((movie: Movie) => {
    navigation.navigate('Category', { movie })
  }, [navigation])

  const renderCard = useCallback(
    ({ item, index }: { item: typeof MOCK_POOL[0]; index: number }) => (
      <View style={index % 2 === 0 ? styles.colLeft : styles.colRight}>
        <MovieCard movie={item} onPress={handlePress} />
      </View>
    ),
    [handlePress]
  )

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>CineRank</Text>
          <Text style={styles.tagline}>Your personal film rankings</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>E</Text>
        </View>
      </View>

      {/* ── Search ── */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search a film to rank..."
            placeholderTextColor={COLORS.textSecondary}
            value={search}
            onChangeText={setSearch}
            clearButtonMode="while-editing"
          />
        </View>
      </View>

      {/* ── Genre chips ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {GENRES.map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.chip, activeGenre === g && styles.chipActive]}
            onPress={() => setActiveGenre(g)}
            activeOpacity={0.75}
          >
            <Text style={[styles.chipLabel, activeGenre === g && styles.chipLabelActive]}>
              {g}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── Results count ── */}
      <View style={styles.countRow}>
        <Text style={styles.countText}>
          {filtered.length} film{filtered.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* ── Grid ── */}
      <FlatList
        data={filtered}
        keyExtractor={(m) => m.id}
        numColumns={2}
        renderItem={renderCard}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🎬</Text>
            <Text style={styles.emptyTitle}>No films found</Text>
            <Text style={styles.emptyHint}>Try a different search or genre</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 4,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.8,
  },
  tagline: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
    fontWeight: '400',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },

  // Search
  searchRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 8,
  },
  searchIcon: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginTop: -1,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '400',
  },

  // Genre chips
  chips: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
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
  chipLabelActive: {
    color: '#FFFFFF',
  },

  // Count
  countRow: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  countText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  // Grid
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  row: {
    gap: 12,
    justifyContent: 'space-between',
  },
  colLeft: { flex: 1 },
  colRight: { flex: 1 },

  // Empty state
  empty: {
    alignItems: 'center',
    paddingTop: 64,
    gap: 8,
  },
  emptyIcon: { fontSize: 44, marginBottom: 4 },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  emptyHint: { fontSize: 13, color: COLORS.textSecondary },
})
