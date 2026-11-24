import React, { useCallback, useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { useLocalSearchParams } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import AppHeader from '../../../src/ui/AppHeader'
import SheetMusicViewer from '../../../src/ui/SheetMusicViewer'
import { EmptyState, ErrorState, LoadingState } from '../../../src/ui/StateView'
import { isBookKey } from '../../../src/domain/types'
import { useColors } from '../../../src/hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../../../src/store/hooks'
import { fetchHymnDetail } from '../../../src/store/slices/hymnDetailSlice'

export default function ScoreScreen() {
  const { book: rawBook, id: rawId } = useLocalSearchParams<{ book: string; id: string }>()
  const book = isBookKey(rawBook) ? rawBook : null
  const id = typeof rawId === 'string' ? rawId : ''
  const c = useColors()
  const insets = useSafeAreaInsets()
  const [fullscreen, setFullscreen] = useState(false)
  const dispatch = useAppDispatch()
  const { data, status, error } = useAppSelector((s) => s.hymnDetail)
  const load = useCallback(() => {
    if (book && id) dispatch(fetchHymnDetail({ book, id }))
  }, [dispatch, book, id])
  useEffect(() => { load() }, [load])
  // ignore data that belongs to a previously opened hymn
  const hymn = data && data.hymn.book === book && data.hymn.id === id ? data.hymn : null

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar hidden={fullscreen} style="light" />
      {fullscreen ? <View style={{ height: insets.top }} /> : <AppHeader title="Partitura" back />}
      {status === 'error' ? (
        <ErrorState message={error ?? undefined} onRetry={load} />
      ) : !hymn && status !== 'ready' ? (
        <LoadingState />
      ) : !hymn || hymn.scores.length === 0 ? (
        <EmptyState icon="musical-notes-outline" title="Sem partitura" text="Este cântico não tem partitura Tonic Sol-fa." />
      ) : (
        <View style={{ flex: 1, paddingLeft: insets.left, paddingRight: insets.right, paddingBottom: insets.bottom }}>
          {!fullscreen ? <Text numberOfLines={2} style={[s.title, { color: c.text }]}>{hymn.id}. {hymn.title}</Text> : null}
          <SheetMusicViewer paths={hymn.scores} fullscreen={fullscreen} onToggleFullscreen={() => setFullscreen((f) => !f)} />
        </View>
      )}
    </View>
  )
}

const s = StyleSheet.create({ title: { fontSize: 16, fontWeight: '600', textAlign: 'center', paddingHorizontal: 16, paddingTop: 10 } })
