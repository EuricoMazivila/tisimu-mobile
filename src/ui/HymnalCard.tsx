import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { MusicNote } from './art'
import { useColors } from '../hooks/useTheme'
import { fonts } from '../theme'

interface Props {
  name: string
  count: number
  description?: string
  onPress: () => void
}

export default function HymnalCard({ name, count, description, onPress }: Props) {
  const c = useColors()
  return (
    <Pressable
      onPress={onPress} accessibilityRole="button" accessibilityLabel={`${name}, ${count} cânticos`}
      android_ripple={{ color: c.tint }}
      style={[s.card, { backgroundColor: c.card, borderColor: c.border }]}
    >
      <View style={[s.icon, { backgroundColor: c.tint }]}><MusicNote size={30} color={c.primary} /></View>
      <View style={s.body}>
        <Text style={[s.name, { color: c.text, fontFamily: fonts.serif }]}>{name}</Text>
        <Text style={[s.count, { color: c.muted }]}>{count} cânticos</Text>
        {description ? <Text numberOfLines={2} style={[s.desc, { color: c.muted }]}>{description}</Text> : null}
      </View>
      <View style={[s.go, { backgroundColor: c.primary }]}><Ionicons name="chevron-forward" size={20} color={c.onPrimary} /></View>
    </Pressable>
  )
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18, borderWidth: 1, padding: 10, shadowColor: '#062B63', shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  icon: { width: 52, height: 52, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  name: { fontSize: 18, fontWeight: '700' },
  count: { fontSize: 14, marginTop: 1 },
  desc: { fontSize: 13, marginTop: 4 },
  go: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
})
