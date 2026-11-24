import React from 'react'
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useColors } from '../hooks/useTheme'

interface Props<T extends string | number> {
  visible: boolean
  title: string
  options: { value: T; label: string }[]
  value: T
  onSelect: (v: T) => void
  onClose: () => void
  /** optional preview (e.g. text at the selected size) */
  footer?: React.ReactNode
}

export default function ChoiceSheet<T extends string | number>({ visible, title, options, value, onSelect, onClose, footer }: Props<T>) {
  const c = useColors()
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={s.backdrop} onPress={onClose} accessibilityLabel="Fechar">
        <Pressable style={[s.sheet, { backgroundColor: c.card }]} onPress={() => {}}>
          <Text style={[s.title, { color: c.text }]}>{title}</Text>
          {options.map((o) => {
            const on = o.value === value
            return (
              <Pressable key={String(o.value)} onPress={() => { onSelect(o.value); onClose() }} accessibilityRole="radio" accessibilityState={{ selected: on }} style={[s.row, { borderBottomColor: c.border }]}>
                <Text style={[s.label, { color: on ? c.primary : c.text, fontWeight: on ? '700' : '400' }]}>{o.label}</Text>
                {on ? <Ionicons name="checkmark" size={22} color={c.primary} /> : <View style={{ width: 22 }} />}
              </Pressable>
            )
          })}
          {footer}
        </Pressable>
      </Pressable>
    </Modal>
  )
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(6,43,99,0.45)', justifyContent: 'center', padding: 24 },
  sheet: { borderRadius: 20, paddingVertical: 10, paddingHorizontal: 18 },
  title: { fontSize: 19, fontWeight: '700', paddingVertical: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  label: { fontSize: 17 },
})
