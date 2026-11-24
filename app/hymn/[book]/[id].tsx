import React, { useCallback, useEffect } from 'react'
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import AppHeader from '../../../src/ui/AppHeader'
import FavoriteButton from '../../../src/ui/FavoriteButton'
import HymnLyrics from '../../../src/ui/HymnLyrics'
import { EmptyState, ErrorState, LoadingState } from '../../../src/ui/StateView'
import { markOpened, shareText } from '../../../src/services/hymnService'
import { isBookKey } from '../../../src/domain/types'
import { openScore } from '../../../src/ui/nav'
import { useColors } from '../../../src/hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../../../src/store/hooks'
import { fetchHymnDetail } from '../../../src/store/slices/hymnDetailSlice'
import { setFontSize } from '../../../src/store/slices/settingsSlice'
import { FONT_SIZES, fontSizeLabel } from '../../../src/theme'

export default function HymnScreen() {
  const { book: rawBook, id: rawId } = useLocalSearchParams<{ book: string; id: string }>()
  const book = isBookKey(rawBook) ? rawBook : null
  const id = typeof rawId === 'string' ? rawId : ''
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const dispatch = useAppDispatch()
  const c = useColors()
  const fontSize = useAppSelector((s) => s.settings.fontSize)
  const { data, status, error } = useAppSelector((s) => s.hymnDetail)

  const load = useCallback(() => {
    if (book && id) dispatch(fetchHymnDetail({ book, id }))
  }, [dispatch, book, id])
  useEffect(() => { load() }, [load])
  // remember the hymn as "recently opened"
  useEffect(() => { if (book && id) markOpened(book, id).catch(() => {}) }, [book, id])

  // ignore data that belongs to a previously opened hymn
  const current = data && data.hymn.book === book && data.hymn.id === id ? data : null
  const hymn = current?.hymn
  const isText = !!hymn?.text
  const title = !hymn ? 'Cântico' : isText ? hymn.title : `Cântico ${hymn.id}`

  const step = (dir: -1 | 1) => {
    const target = dir < 0 ? current?.prev : current?.next
    if (book && target) router.replace({ pathname: '/hymn/[book]/[id]', params: { book, id: target } })
  }
  const bump = (dir: -1 | 1) => {
    const ix = FONT_SIZES.findIndex((f) => f.value === fontSize)
    const next = FONT_SIZES[Math.min(FONT_SIZES.length - 1, Math.max(0, (ix < 0 ? 1 : ix) + dir))]
    dispatch(setFontSize(next.value))
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader title={title} back right={hymn ? <FavoriteButton book={hymn.book} id={hymn.id} idleColor="#FFFFFF" /> : undefined} />
      {status === 'error' ? (
        <ErrorState message={error ?? undefined} onRetry={load} />
      ) : !current && status !== 'ready' ? (
        <LoadingState />
      ) : !hymn ? (
        <EmptyState icon="help-circle-outline" title="Cântico não encontrado" />
      ) : (
        <>
          <ScrollView contentContainerStyle={{ padding: 16, paddingLeft: 16 + insets.left, paddingRight: 16 + insets.right, paddingBottom: 24 }}>
            <HymnLyrics hymn={hymn} fontSize={fontSize} />

            {hymn.scores.length > 0 ? (
              <Pressable
                onPress={() => openScore(router, hymn.book, hymn.id)} accessibilityRole="button" accessibilityLabel="Ver partitura Tonic Sol-fa"
                android_ripple={{ color: c.tint }} style={[s.score, { backgroundColor: c.tint }]}
              >
                <Ionicons name="musical-notes" size={26} color={c.primary} />
                <Text style={[s.scoreText, { color: c.text }]}>Partitura (Tonic Sol-fa)</Text>
                <Ionicons name="chevron-forward" size={20} color={c.primary} />
              </Pressable>
            ) : null}

            <View style={s.size}>
              <Pressable onPress={() => bump(-1)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Diminuir letra"><Text style={[s.a, { color: c.primary }]}>A−</Text></Pressable>
              <Text style={[s.sizeText, { color: c.muted }]}>{fontSizeLabel(fontSize)}</Text>
              <Pressable onPress={() => bump(1)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Aumentar letra"><Text style={[s.a, { color: c.primary }]}>A+</Text></Pressable>
              <Pressable onPress={() => Share.share({ title: hymn.title, message: shareText(hymn) }).catch(() => {})} hitSlop={10} accessibilityRole="button" accessibilityLabel="Partilhar" style={{ marginLeft: 12 }}>
                <Ionicons name="share-social-outline" size={24} color={c.primary} />
              </Pressable>
            </View>
          </ScrollView>

          <View style={[s.nav, { backgroundColor: c.card, borderTopColor: c.border, paddingBottom: Math.max(insets.bottom, 8) }]}>
            <Pressable disabled={!current?.prev} onPress={() => step(-1)} accessibilityRole="button" accessibilityLabel="Cântico anterior" style={[s.navBtn, { backgroundColor: c.primary, opacity: current?.prev ? 1 : 0.35 }]}>
              <Ionicons name="chevron-back" size={18} color={c.onPrimary} /><Text style={[s.navText, { color: c.onPrimary }]}>Anterior</Text>
            </Pressable>
            <Pressable disabled={!current?.next} onPress={() => step(1)} accessibilityRole="button" accessibilityLabel="Cântico seguinte" style={[s.navBtn, { backgroundColor: c.primary, opacity: current?.next ? 1 : 0.35 }]}>
              <Text style={[s.navText, { color: c.onPrimary }]}>Seguinte</Text><Ionicons name="chevron-forward" size={18} color={c.onPrimary} />
            </Pressable>
          </View>
        </>
      )}
    </View>
  )
}

const s = StyleSheet.create({
  score: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, paddingVertical: 16, paddingHorizontal: 18, marginTop: 4 },
  scoreText: { flex: 1, fontSize: 17, fontWeight: '600' },
  size: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 22, marginTop: 22 },
  a: { fontSize: 22, fontWeight: '700' },
  sizeText: { fontSize: 15 },
  nav: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth },
  navBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 18 },
  navText: { fontSize: 16, fontWeight: '600' },
})
