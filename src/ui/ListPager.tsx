import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useColors } from '../hooks/useTheme'

interface Props { from: number; to: number; total: number; page: number; pages: number; onPage: (p: number) => void }

export default function ListPager({ from, to, total, page, pages, onPage }: Props) {
  const c = useColors()
  const Btn = ({ dir, disabled }: { dir: -1 | 1; disabled: boolean }) => (
    <Pressable
      disabled={disabled} onPress={() => onPage(page + dir)} hitSlop={8} accessibilityRole="button"
      accessibilityLabel={dir < 0 ? 'Página anterior' : 'Página seguinte'} style={{ opacity: disabled ? 0.3 : 1, padding: 6 }}
    >
      <Ionicons name={dir < 0 ? 'chevron-back' : 'chevron-forward'} size={22} color={c.primary} />
    </Pressable>
  )
  return (
    <View style={[s.bar, { backgroundColor: c.tint }]}>
      <Btn dir={-1} disabled={page <= 0} />
      <Text style={[s.text, { color: c.primary }]} accessibilityLiveRegion="polite">Mostrando {from}–{to} de {total}</Text>
      <Btn dir={1} disabled={page >= pages - 1} />
    </View>
  )
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 16, marginVertical: 8, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4 },
  text: { fontSize: 15, fontWeight: '600' },
})
