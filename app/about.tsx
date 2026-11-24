import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import Constants from 'expo-constants'
import AppHeader from '../src/ui/AppHeader'
import { Logo } from '../src/ui/art'
import { bookInfo } from '../src/services/hymnService'
import { BOOK_KEYS } from '../src/domain/types'
import { useColors } from '../src/hooks/useTheme'
import { fonts } from '../src/theme'

export default function AboutScreen() {
  const c = useColors()
  const version = Constants.expoConfig?.version ?? '1.0.0'
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader title="Sobre a aplicação" back />
      <ScrollView contentContainerStyle={s.body}>
        <Logo width={110} color={c.primary} />
        <Text style={[s.name, { color: c.text, fontFamily: fonts.serif }]}>Tisimu</Text>
        <Text style={[s.muted, { color: c.muted }]}>Hinário Digital Cristão · versão {version}</Text>
        <Text style={[s.p, { color: c.text }]}>
          Reúne os cânticos de dois hinários da igreja num só lugar, para consultar a letra e a partitura sem ligação à Internet.
        </Text>
        {BOOK_KEYS.map((k) => {
          const b = bookInfo(k)
          return (
            <View key={k} style={[s.card, { backgroundColor: c.surface, borderColor: c.border }]}>
              <Text style={[s.cardTitle, { color: c.text }]}>{b.name}</Text>
              <Text style={[s.muted, { color: c.muted }]}>{b.count} cânticos</Text>
              <Text style={[s.p, { color: c.text }]}>{b.subtitle}</Text>
            </View>
          )
        })}
        <Text style={[s.small, { color: c.muted }]}>
          As letras foram digitalizadas e transcritas a partir dos livros e podem conter pequenos erros. As partituras são as imagens originais, sem alterações.
        </Text>
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  body: { alignItems: 'center', padding: 24, gap: 10 },
  name: { fontSize: 26, fontWeight: '700', marginTop: 6 },
  muted: { fontSize: 14 },
  p: { fontSize: 16, lineHeight: 23, textAlign: 'center' },
  card: { width: '100%', borderRadius: 16, borderWidth: 1, padding: 16, gap: 4, marginTop: 8 },
  cardTitle: { fontSize: 18, fontWeight: '700' },
  small: { fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 12 },
})
