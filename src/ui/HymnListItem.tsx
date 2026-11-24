import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import FavoriteButton from './FavoriteButton'
import { BOOKS } from '../data/books'
import type { HymnSummary } from '../domain/types'
import { useColors } from '../hooks/useTheme'

interface Props {
  hymn: HymnSummary
  onPress: () => void
  /** shows the hymnal name (search and favourites) */
  showBook?: boolean
  /** shows the favourite heart; when false, only the chevron is shown */
  favorite?: boolean
}

export default function HymnListItem({ hymn, onPress, showBook, favorite = true }: Props) {
  const c = useColors()
  const isText = hymn.id === '§'
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${isText ? '' : 'Cântico ' + hymn.id + ', '}${hymn.title}${showBook ? ', ' + BOOKS[hymn.book].short : ''}`}
      android_ripple={{ color: c.tint }}
      style={[s.row, { borderBottomColor: c.border }]}
    >
      <View style={[s.badge, { backgroundColor: c.primary }]}>
        <Text style={[s.badgeText, { color: c.onPrimary }]}>{isText ? '✝' : hymn.id}</Text>
      </View>
      <View style={s.body}>
        <Text numberOfLines={2} style={[s.title, { color: c.text }]}>{hymn.title}</Text>
        {showBook ? <Text style={[s.book, { color: c.accent }]}>{BOOKS[hymn.book].short}</Text> : null}
      </View>
      {favorite ? <FavoriteButton book={hymn.book} id={hymn.id} /> : null}
      <Ionicons name="chevron-forward" size={20} color={c.muted} />
    </Pressable>
  )
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  badge: { minWidth: 36, height: 36, borderRadius: 18, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 15, fontWeight: '700' },
  body: { flex: 1 },
  title: { fontSize: 16, lineHeight: 21 },
  book: { fontSize: 13, marginTop: 2, fontStyle: 'italic' },
})
