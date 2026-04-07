import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Category } from '../../types'
import { CATEGORIES, COLORS } from '../../constants'

interface Props {
  onSelect: (cat: Category) => void
}

export const CategoryPrompt = ({ onSelect }: Props) => (
  <View style={styles.wrap}>
    <Text style={styles.heading}>How was it?</Text>
    <View style={styles.row}>
      {(Object.keys(CATEGORIES) as Category[]).map((key) => {
        const { label, color, emoji } = CATEGORIES[key]
        return (
          <TouchableOpacity
            key={key}
            style={styles.option}
            onPress={() => onSelect(key)}
            activeOpacity={0.8}
          >
            <View style={[styles.circle, { backgroundColor: color }]}>
              <Text style={styles.emoji}>{emoji}</Text>
            </View>
            <Text style={styles.label}>{label}</Text>
          </TouchableOpacity>
        )
      })}
    </View>
  </View>
)

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 40,
    letterSpacing: -0.5,
  },
  row: {
    flexDirection: 'row',
    gap: 24,
  },
  option: {
    alignItems: 'center',
    gap: 10,
  },
  circle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  emoji: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: 80,
  },
})
