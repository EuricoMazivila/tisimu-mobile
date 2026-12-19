import React from 'react'
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useColors } from '../hooks/useTheme'

interface Props {
  icon: React.ComponentProps<typeof Ionicons>['name']
  label: string
  /** overrides the default (primary) icon colour */
  iconColor?: string
  value?: string
  onPress?: () => void
  /** when set, shows a switch instead of the chevron */
  switchValue?: boolean
  onSwitch?: (v: boolean) => void
}

export default function SettingsItem({ icon, label, iconColor, value, onPress, switchValue, onSwitch }: Props) {
  const c = useColors()
  const isSwitch = switchValue !== undefined
  return (
    <Pressable
      onPress={isSwitch ? () => onSwitch?.(!switchValue) : onPress}
      accessibilityRole={isSwitch ? 'switch' : 'button'} accessibilityLabel={label} accessibilityState={isSwitch ? { checked: switchValue } : undefined}
      android_ripple={{ color: c.tint }}
      style={[s.row, { borderBottomColor: c.border }]}
    >
      <Ionicons name={icon} size={24} color={iconColor ?? c.primary} style={s.icon} />
      <Text style={[s.label, { color: c.text }]}>{label}</Text>
      {value ? <Text style={[s.value, { color: c.accent }]}>{value}</Text> : null}
      {isSwitch
        ? <Switch value={switchValue} onValueChange={onSwitch} trackColor={{ true: c.primary, false: c.border }} thumbColor="#FFFFFF" />
        : <Ionicons name="chevron-forward" size={20} color={c.muted} />}
    </Pressable>
  )
}

export const SettingsGroup = ({ children }: { children: React.ReactNode }) => <View>{children}</View>

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 60, paddingHorizontal: 20, borderBottomWidth: StyleSheet.hairlineWidth },
  icon: { width: 28, textAlign: 'center' },
  label: { flex: 1, fontSize: 17 },
  value: { fontSize: 15, fontWeight: '600' },
})
