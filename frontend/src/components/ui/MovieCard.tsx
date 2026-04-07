import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native'
import { Movie } from '../../types'
import { COLORS, POSTER_PALETTE } from '../../constants'

interface Props {
  movie: Movie
  onPress?: (movie: Movie) => void
}

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 48) / 2  // 2 columns, 16px side padding + 8px gap

const posterColor = (id: string) =>
  POSTER_PALETTE[parseInt(id) % POSTER_PALETTE.length]

// Subtle grain overlay — two diagonal stripes to simulate texture
const PosterOverlay = () => (
  <View style={StyleSheet.absoluteFill} pointerEvents="none">
    <View style={overlay.gradient} />
  </View>
)

export const MovieCard = ({ movie, onPress }: Props) => (
  <TouchableOpacity
    style={[styles.card, { width: CARD_WIDTH }]}
    onPress={() => onPress?.(movie)}
    activeOpacity={0.88}
  >
    {/* Poster */}
    <View style={[styles.poster, { backgroundColor: posterColor(movie.id) }]}>
      <PosterOverlay />
      {/* Large muted initial */}
      <Text style={styles.initial}>{movie.title[0]}</Text>
      {/* Genre badge */}
      <View style={styles.genreBadge}>
        <Text style={styles.genreText}>{movie.genre.toUpperCase()}</Text>
      </View>
    </View>

    {/* Info */}
    <View style={styles.info}>
      <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
      <Text style={styles.year}>{movie.year}</Text>
    </View>
  </TouchableOpacity>
)

const overlay = StyleSheet.create({
  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    // bottom shadow to make genre badge readable
    borderRadius: 14,
    background: 'linear-gradient(transparent 50%, rgba(0,0,0,0.35) 100%)',
  },
})

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  poster: {
    height: CARD_WIDTH * 1.35,   // 2:3-ish aspect ratio like a real poster
    justifyContent: 'center',
    alignItems: 'center',
  },
  initial: {
    fontSize: 64,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.12)',
    letterSpacing: -2,
  },
  genreBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  genreText: {
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 0.8,
  },
  info: {
    padding: 10,
    paddingBottom: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 18,
    marginBottom: 3,
  },
  year: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
})
