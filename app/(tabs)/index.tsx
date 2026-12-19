import React, { useState } from 'react'
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import HymnalCard from '../../src/ui/HymnalCard'
import HymnSearchBar from '../../src/ui/HymnSearchBar'
import { StaffLogo } from '../../src/ui/art'
import { bookInfo } from '../../src/services/hymnService'
import { BOOK_KEYS } from '../../src/domain/types'
import { openBook } from '../../src/ui/nav'
import { useColors } from '../../src/hooks/useTheme'
import { fonts } from '../../src/theme'

export default function HomeScreen() {
  const c = useColors()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const [viewH, setViewH] = useState(0)
  const [contentH, setContentH] = useState(0)

  const quick = [
    { icon: 'star' as const, label: 'Favoritos', onPress: () => router.navigate('/favorites') },
    { icon: 'search' as const, label: 'Pesquisa', onPress: () => router.push('/search') },
    { icon: 'settings' as const, label: 'Definições', onPress: () => router.navigate('/settings') },
    {
      icon: 'cloud-download' as const, label: 'Offline',
      onPress: () => Alert.alert('Acesso offline', 'Todos os cânticos e partituras estão guardados no seu telemóvel. Não precisa de ligação à Internet.'),
    },
  ]

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.surface }} contentContainerStyle={{ paddingBottom: 12 }}
      onLayout={(e) => setViewH(e.nativeEvent.layout.height)}
      onContentSizeChange={(_, h) => setContentH(h)}
      scrollEnabled={contentH > viewH + 1} bounces={false} overScrollMode="never" showsVerticalScrollIndicator={false}
    >
      <LinearGradient colors={[c.headerFrom, '#1683E8']} style={[s.hero, { paddingTop: insets.top + 8, paddingLeft: 20 + insets.left, paddingRight: 20 + insets.right }]}>
        <View style={s.topRow}>
          <Text style={[s.brand, { fontFamily: fonts.serif }]} accessibilityRole="header">Tisimu</Text>
          <Pressable onPress={() => router.push('/search')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Pesquisar">
            <Ionicons name="search" size={25} color="#FFFFFF" />
          </Pressable>
        </View>
        <View style={s.welcome}>
          <StaffLogo width={92} line="#FFFFFF" note="#FFFFFF" outline="#0B4A9A" />
          <Text style={[s.hello, { fontFamily: fonts.serif }]}>Louvai ao Senhor{'\n'}com cânticos</Text>
          <View style={s.verseCard}>
            <Text style={[s.verse, { fontFamily: fonts.serif }]}>“Tudo quanto tem fôlego louve ao Senhor.”</Text>
            <View style={s.refRow}>
              <View style={s.refLine} />
              <Text style={s.ref}>Salmos 150:6</Text>
              <View style={s.refLine} />
            </View>
          </View>
        </View>
      </LinearGradient>

      <View style={[s.searchWrap, { paddingLeft: 16 + insets.left, paddingRight: 16 + insets.right }]}>
        <HymnSearchBar onPress={() => router.push('/search')} />
      </View>

      <View style={[s.cards, { paddingLeft: 16 + insets.left, paddingRight: 16 + insets.right }]}>
        {BOOK_KEYS.map((key) => {
          const b = bookInfo(key)
          return <HymnalCard key={key} name={b.name} count={b.count} onPress={() => openBook(router, key)} />
        })}
      </View>

      <Text style={[s.section, { color: c.text, fontFamily: fonts.serif }]}>Acesso Rápido</Text>
      <View style={[s.quick, { paddingLeft: 16 + insets.left, paddingRight: 16 + insets.right }]}>
        {quick.map((q) => (
          <Pressable key={q.label} onPress={q.onPress} accessibilityRole="button" accessibilityLabel={q.label} style={[s.tile, { backgroundColor: c.card, borderColor: c.border }]}>
            <Ionicons name={q.icon} size={24} color={c.primary} />
            <Text style={[s.tileText, { color: c.text }]}>{q.label}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  hero: { paddingBottom: 40, overflow: 'hidden' },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: '#FFFFFF', fontSize: 23, fontWeight: '700' },
  welcome: { alignItems: 'center', marginTop: 6, gap: 2 },
  hello: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', textAlign: 'center', lineHeight: 35, marginTop: 2, textShadowColor: 'rgba(6,43,99,0.45)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 6 },
  verseCard: { marginTop: 8, alignSelf: 'stretch', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 16, backgroundColor: 'rgba(6,43,99,0.38)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)', alignItems: 'center', gap: 6 },
  verse: { color: '#FFFFFF', fontSize: 18, lineHeight: 24, fontStyle: 'italic', fontWeight: '600', textAlign: 'center' },
  refRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  refLine: { width: 28, height: 1.5, backgroundColor: '#E7B52E' },
  ref: { color: '#FFD566', fontSize: 14, fontWeight: '700', letterSpacing: 0.5 },
  searchWrap: { marginTop: -26 },
  cards: { marginTop: 12, gap: 10 },
  section: { fontSize: 18, fontWeight: '700', marginTop: 14, marginBottom: 8, textAlign: 'center' },
  quick: { flexDirection: 'row', gap: 10 },
  tile: { flex: 1, alignItems: 'center', gap: 6, paddingVertical: 10, borderRadius: 14, borderWidth: 1 },
  tileText: { fontSize: 12, fontWeight: '600' },
})
