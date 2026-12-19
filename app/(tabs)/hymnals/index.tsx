import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import AppHeader, { HeaderIcon } from '../../../src/ui/AppHeader'
import HymnalCard from '../../../src/ui/HymnalCard'
import { bookInfo } from '../../../src/services/hymnService'
import { BOOK_KEYS } from '../../../src/domain/types'
import { openBook } from '../../../src/ui/nav'
import { useColors } from '../../../src/hooks/useTheme'

export default function HymnalsScreen() {
  const c = useColors()
  const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <AppHeader title="Hinários" right={<HeaderIcon name="search" label="Pesquisar" onPress={() => router.push('/search')} />} />
      <ScrollView contentContainerStyle={s.body}>
        <Text style={[s.intro, { color: c.muted }]}>Escolha o hinário. Cada um tem a sua lista, e a pesquisa pode ser feita em todos ao mesmo tempo.</Text>
        {BOOK_KEYS.map((key) => {
          const b = bookInfo(key)
          return <HymnalCard key={key} name={b.name} count={b.count} description={b.subtitle} onPress={() => openBook(router, key)} />
        })}
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  body: { padding: 16, gap: 14 },
  intro: { fontSize: 15, lineHeight: 21, marginBottom: 4 },
})
