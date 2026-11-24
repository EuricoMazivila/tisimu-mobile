import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useColors } from '../hooks/useTheme'
import { BOOKS } from '../data/books'
import { fonts } from '../theme'
import type { Hymn } from '../domain/types'

/** Title, hymnal of origin and full lyrics with stanzas and choruses separated. */
export default function HymnLyrics({ hymn, fontSize }: { hymn: Hymn; fontSize: number }) {
  const c = useColors()
  const lh = Math.round(fontSize * 1.5)
  const firstChorus = hymn.items.find((i) => i.k === 'c' && i.l.length)?.l ?? []
  return (
    <View>
      <View style={[s.titleCard, { backgroundColor: c.tint }]}>
        <Text style={[s.title, { color: c.text, fontFamily: fonts.serif }]} accessibilityRole="header">{hymn.title}</Text>
        <Text style={[s.book, { color: c.accent, fontFamily: fonts.serif }]}>{BOOKS[hymn.book].short}</Text>
      </View>

      {hymn.text?.map((p, k) => (
        <Text key={`t${k}`} style={{ color: c.text, fontSize, lineHeight: lh, marginBottom: 16 }}>{p}</Text>
      ))}

      {hymn.items.map((it, k) =>
        it.k === 'v' ? (
          <View key={k} style={s.verse}>
            <Text style={[s.num, { color: c.primary, fontSize: fontSize + 2, lineHeight: lh, fontFamily: fonts.serif }]}>{it.n}</Text>
            <Text style={[s.lines, { color: c.text, fontSize, lineHeight: lh }]}>{it.l.join('\n')}</Text>
          </View>
        ) : (
          <View key={k} style={[s.chorus, { backgroundColor: c.surface, borderLeftColor: c.accent }]}>
            <Text style={[s.chorusLabel, { color: c.accent }]}>CORO</Text>
            <Text style={{ color: c.text, fontSize, lineHeight: lh, fontStyle: 'italic' }}>{(it.l.length ? it.l : firstChorus).join('\n')}</Text>
          </View>
        ),
      )}
    </View>
  )
}

const s = StyleSheet.create({
  titleCard: { borderRadius: 18, paddingVertical: 16, paddingHorizontal: 18, alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 25, fontWeight: '700', textAlign: 'center', lineHeight: 31 },
  book: { fontSize: 18, fontStyle: 'italic', marginTop: 6 },
  verse: { flexDirection: 'row', gap: 14, marginBottom: 20 },
  num: { width: 26, fontWeight: '700' },
  lines: { flex: 1 },
  chorus: { borderLeftWidth: 4, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, marginBottom: 20, marginLeft: 40 },
  chorusLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 1.5, marginBottom: 4 },
})
