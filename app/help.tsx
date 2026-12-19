import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import AppHeader from '../src/ui/AppHeader'
import { useColors } from '../src/hooks/useTheme'

const TIPS: { icon: React.ComponentProps<typeof Ionicons>['name']; title: string; text: string }[] = [
  { icon: 'book', title: 'Escolher o hinário', text: 'No Início ou em Hinários, toque em Tisimu ta Ivangeli ou em Rindzelani.' },
  { icon: 'search', title: 'Pesquisar', text: 'Escreva o número, o título ou uma palavra da letra. Pode pesquisar em todos os hinários ou só num.' },
  { icon: 'heart', title: 'Favoritos', text: 'Toque no coração para guardar um cântico. Ficam no telemóvel e aparecem em Favoritos.' },
  { icon: 'musical-notes', title: 'Partituras', text: 'Nos cânticos com partitura, toque em “Partitura (Tonic Sol-fa)”. Use dois dedos ou os botões + e − para ampliar, e arraste para mover.' },
  { icon: 'text', title: 'Tamanho da letra', text: 'Use A− e A+ no cântico, ou o Tamanho da letra nas Definições.' },
  { icon: 'cloud-offline', title: 'Sem Internet', text: 'Tudo funciona offline: letras e partituras estão guardadas na aplicação.' },
]

export default function HelpScreen() {
  const c = useColors()
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader title="Ajuda" back />
      <ScrollView contentContainerStyle={s.body}>
        {TIPS.map((t) => (
          <View key={t.title} style={s.row}>
            <View style={[s.icon, { backgroundColor: c.tint }]}><Ionicons name={t.icon} size={22} color={c.primary} /></View>
            <View style={{ flex: 1 }}>
              <Text style={[s.title, { color: c.text }]}>{t.title}</Text>
              <Text style={[s.text, { color: c.muted }]}>{t.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  body: { padding: 20, gap: 18 },
  row: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  icon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '700' },
  text: { fontSize: 15, lineHeight: 21, marginTop: 2 },
})
