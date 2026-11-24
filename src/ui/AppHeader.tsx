import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useColors } from '../hooks/useTheme'
import { fonts } from '../theme'

interface Props {
  title: string
  subtitle?: string
  /** shows the back arrow */
  back?: boolean
  onBack?: () => void
  right?: React.ReactNode
}

export function HeaderIcon({ name, onPress, label, color = '#FFFFFF' }: { name: React.ComponentProps<typeof Ionicons>['name']; onPress: () => void; label: string; color?: string }) {
  return (
    <Pressable onPress={onPress} hitSlop={10} accessibilityRole="button" accessibilityLabel={label} style={s.icon}>
      <Ionicons name={name} size={24} color={color} />
    </Pressable>
  )
}

/** Blue gradient header; also covers the status bar area. */
export default function AppHeader({ title, subtitle, back, onBack, right }: Props) {
  const insets = useSafeAreaInsets()
  const c = useColors()
  const router = useRouter()
  return (
    <LinearGradient colors={[c.headerFrom, c.headerTo]} style={{ paddingTop: insets.top, paddingLeft: insets.left, paddingRight: insets.right }}>
      <View style={s.row}>
        <View style={s.side}>
          {back ? <HeaderIcon name="chevron-back" label="Voltar" onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))} /> : null}
        </View>
        <View style={s.center}>
          <Text numberOfLines={1} style={[s.title, { fontFamily: fonts.serif }]} accessibilityRole="header">{title}</Text>
          {subtitle ? <Text numberOfLines={1} style={s.sub}>{subtitle}</Text> : null}
        </View>
        <View style={[s.side, { alignItems: 'flex-end' }]}>{right}</View>
      </View>
    </LinearGradient>
  )
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingHorizontal: 8 },
  side: { width: 72, flexDirection: 'row', alignItems: 'center', gap: 4 },
  center: { flex: 1, alignItems: 'center' },
  title: { color: '#FFFFFF', fontSize: 21, fontWeight: '600' },
  sub: { color: '#CFE2FA', fontSize: 12, marginTop: 1 },
  icon: { padding: 6 },
})
