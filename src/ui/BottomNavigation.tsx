import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import type { Tabs } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useColors } from '../hooks/useTheme'

type BottomTabBarProps = Parameters<NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>>[0]
type IconName = React.ComponentProps<typeof Ionicons>['name']
const TABS: Record<string, { label: string; on: IconName; off: IconName }> = {
  index: { label: 'Início', on: 'home', off: 'home-outline' },
  hymnals: { label: 'Hinários', on: 'book', off: 'book-outline' },
  favorites: { label: 'Favoritos', on: 'heart', off: 'heart-outline' },
  settings: { label: 'Definições', on: 'settings', off: 'settings-outline' },
}

export default function BottomNavigation({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const c = useColors()
  const insets = useSafeAreaInsets()
  return (
    <View style={[s.bar, { backgroundColor: c.card, borderTopColor: c.border, paddingBottom: Math.max(insets.bottom, 6), paddingLeft: insets.left, paddingRight: insets.right }]}>
      {state.routes.map((route, i) => {
        const tab = TABS[route.name]
        if (!tab) return null
        const focused = state.index === i
        const onPress = () => {
          const e = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true })
          if (!focused && !e.defaultPrevented) navigateToTab(route.key)
        }
        const color = focused ? c.primary : c.muted
        return (
          <Pressable key={route.key} onPress={onPress} accessibilityRole="tab" accessibilityLabel={tab.label} accessibilityState={{ selected: focused }} style={s.item}>
            <View style={[s.pill, focused && { backgroundColor: c.tint }]}>
              <Ionicons name={focused ? tab.on : tab.off} size={24} color={color} />
            </View>
            <Text style={[s.label, { color, fontWeight: focused ? '700' : '500' }]}>{tab.label}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 6 },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  pill: { paddingHorizontal: 18, paddingVertical: 3, borderRadius: 16 },
  label: { fontSize: 12 },
})
