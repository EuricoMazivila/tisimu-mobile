import React from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useColors } from '../hooks/useTheme'

interface Props {
  value?: string
  onChangeText?: (t: string) => void
  placeholder?: string
  autoFocus?: boolean
  /** when set, the bar acts as a (non-editable) button */
  onPress?: () => void
  onSubmit?: () => void
}

export default function HymnSearchBar({ value = '', onChangeText, placeholder = 'Pesquisar cânticos…', autoFocus, onPress, onSubmit }: Props) {
  const c = useColors()
  const box = [s.box, { backgroundColor: c.card, borderColor: c.border }]
  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="search" accessibilityLabel="Pesquisar cânticos" style={box}>
        <Ionicons name="search" size={20} color={c.primary} />
        <Text style={[s.input, { color: c.muted }]}>{placeholder}</Text>
      </Pressable>
    )
  }
  return (
    <View style={box}>
      <Ionicons name="search" size={20} color={c.primary} />
      <TextInput
        value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={c.muted}
        autoFocus={autoFocus} autoCorrect={false} autoCapitalize="none" returnKeyType="search" onSubmitEditing={onSubmit}
        accessibilityLabel="Pesquisar cânticos" style={[s.input, { color: c.text }]}
      />
      {value ? (
        <Pressable onPress={() => onChangeText?.('')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Limpar pesquisa">
          <Ionicons name="close" size={22} color={c.primary} />
        </Pressable>
      ) : null}
    </View>
  )
}

const s = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, height: 50 },
  input: { flex: 1, fontSize: 16, paddingVertical: 0 },
})
