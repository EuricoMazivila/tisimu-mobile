import React from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useColors } from '../hooks/useTheme'

export function LoadingState({ label = 'A carregar…' }: { label?: string }) {
  const c = useColors()
  return (
    <View style={s.box} accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator size="large" color={c.primary} />
      <Text style={[s.text, { color: c.muted }]}>{label}</Text>
    </View>
  )
}

export function EmptyState({ icon = 'musical-notes-outline', title, text }: { icon?: React.ComponentProps<typeof Ionicons>['name']; title: string; text?: string }) {
  const c = useColors()
  return (
    <View style={s.box}>
      <View style={[s.circle, { backgroundColor: c.tint }]}><Ionicons name={icon} size={34} color={c.primary} /></View>
      <Text style={[s.title, { color: c.text }]}>{title}</Text>
      {text ? <Text style={[s.text, { color: c.muted }]}>{text}</Text> : null}
    </View>
  )
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  const c = useColors()
  return (
    <View style={s.box}>
      <View style={[s.circle, { backgroundColor: c.tint }]}><Ionicons name="alert-circle-outline" size={36} color={c.heart} /></View>
      <Text style={[s.title, { color: c.text }]}>Ocorreu um erro</Text>
      <Text style={[s.text, { color: c.muted }]}>{message ?? 'Não foi possível carregar os dados.'}</Text>
      {onRetry ? (
        <Pressable onPress={onRetry} accessibilityRole="button" style={[s.btn, { backgroundColor: c.primary }]}>
          <Text style={{ color: c.onPrimary, fontWeight: '600', fontSize: 16 }}>Tentar novamente</Text>
        </Pressable>
      ) : null}
    </View>
  )
}

const s = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center', padding: 32, gap: 10 },
  circle: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  text: { fontSize: 15, textAlign: 'center', lineHeight: 21 },
  btn: { marginTop: 8, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 14 },
})
