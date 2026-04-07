import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Movie } from '../../types'
import { COLORS, POSTER_PALETTE } from '../../constants'

interface Props {
  movieA: Movie
  movieB: Movie
  onPickA: () => void
  onPickB: () => void
}

const posterColor = (id: string) =>
  POSTER_PALETTE[parseInt(id) % POSTER_PALETTE.length]

const FilmPick = ({ movie, onPress }: { movie: Movie; onPress: () => void }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
    <View style={[styles.poster, { backgroundColor: posterColor(movie.id) }]}>
      <Text style={styles.initial}>{movie.title[0]}</Text>
    </View>
    <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
    <Text style={styles.year}>{movie.year}</Text>
  </TouchableOpacity>
)

export const ComparisonCard = ({ movieA, movieB, onPickA, onPickB }: Props) => (
  <View style={styles.wrap}>
    <Text style={styles.heading}>Which do you prefer?</Text>
    <View style={styles.row}>
      <FilmPick movie={movieA} onPress={onPickA} />
      <View style={styles.vs}><Text style={styles.vsText}>vs</Text></View>
      <FilmPick movie={movieB} onPress={onPickB} />
    </View>
  </View>
)

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 32,
    letterSpacing: -0.3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    paddingBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  poster: {
    width: '100%',
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  initial: {
    fontSize: 44,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.25)',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    paddingHorizontal: 8,
    marginBottom: 2,
  },
  year: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  vs: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vsText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
  },
})
