import React from 'react'
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native'
import { useColors } from '../hooks/useTheme'

interface Props<T extends string> {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}

export default function FilterChips<T extends string>({ options, value, onChange }: Props<T>) {
  const c = useColors()
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.scroll} contentContainerStyle={s.row}>
      {options.map((o) => {
        const on = o.value === value
        return (
          <Pressable
            key={o.value} onPress={() => onChange(o.value)} accessibilityRole="button" accessibilityState={{ selected: on }}
            style={[s.chip, { backgroundColor: on ? c.primary : c.tint }]}
          >
            <Text style={[s.text, { color: on ? c.onPrimary : c.primary }]}>{o.label}</Text>
          </Pressable>
        )
      })}
    </ScrollView>
  )
}

const s = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: 8, paddingHorizontal: 16, paddingVertical: 4 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 22 },
  text: { fontSize: 15, fontWeight: '600' },
})
