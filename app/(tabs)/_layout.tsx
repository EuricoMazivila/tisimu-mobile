import React from 'react'
import { Tabs } from 'expo-router'
import BottomNavigation from '../../src/ui/BottomNavigation'

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <BottomNavigation {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Início' }} />
      <Tabs.Screen name="hymnals" options={{ title: 'Hinários' }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favoritos' }} />
      <Tabs.Screen name="settings" options={{ title: 'Definições' }} />
    </Tabs>
  )
}
