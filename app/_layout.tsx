import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import * as SplashScreen from 'expo-splash-screen'
import { Provider } from 'react-redux'
import { store } from '../src/store/store'
import { useAppDispatch, useAppSelector } from '../src/store/hooks'
import { bootstrapApp } from '../src/store/slices/appSlice'
import { useTheme } from '../src/hooks/useTheme'
import SplashIntro from '../src/ui/SplashIntro'
import { ErrorState } from '../src/ui/StateView'

SplashScreen.preventAutoHideAsync().catch(() => {})

/** The intro page stays visible for at least this long, even if loading is faster. */
const MIN_SPLASH_MS = 1900

function Shell() {
  const dispatch = useAppDispatch()
  const status = useAppSelector((s) => s.app.status)
  const error = useAppSelector((s) => s.app.error)
  const { colors } = useTheme()
  const [minDone, setMinDone] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    dispatch(bootstrapApp())
  }, [dispatch])

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {})
    const t = setTimeout(() => setMinDone(true), MIN_SPLASH_MS)
    return () => clearTimeout(t)
  }, [])

  const showSplash = status === 'idle' || status === 'loading' || !minDone
  useEffect(() => {
    if (!showSplash) {
      const t = setTimeout(() => setGone(true), 500)
      return () => clearTimeout(t)
    }
    setGone(false)
  }, [showSplash])

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      {status === 'ready' ? <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} /> : null}
      {status === 'error' ? <ErrorState message={error ?? undefined} onRetry={() => dispatch(bootstrapApp())} /> : null}
      {!gone && status !== 'error' ? <SplashIntro visible={showSplash} /> : null}
    </View>
  )
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Shell />
    </Provider>
  )
}
