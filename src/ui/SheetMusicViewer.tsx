import React, { useRef, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import ZoomableImage, { type ZoomHandle } from '../ZoomableImage'
import { useColors } from '../hooks/useTheme'

interface Props {
  /** original score images (Tonic Sol-fa), in order */
  paths: string[]
  fullscreen: boolean
  onToggleFullscreen: () => void
}

/** Original score with zoom (buttons and gestures), fit to width, fullscreen and page navigation. */
export default function SheetMusicViewer({ paths, fullscreen, onToggleFullscreen }: Props) {
  const c = useColors()
  const zoom = useRef<ZoomHandle>(null)
  const [page, setPage] = useState(0)
  const [scale, setScale] = useState(1)
  const current = paths[Math.min(page, paths.length - 1)]

  const Round = ({ icon, label, onPress, disabled }: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string; onPress: () => void; disabled?: boolean }) => (
    <Pressable
      onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} hitSlop={6}
      style={[s.round, { backgroundColor: c.tint, opacity: disabled ? 0.4 : 1 }]}
    >
      <Ionicons name={icon} size={24} color={c.primary} />
    </Pressable>
  )

  return (
    <View style={{ flex: 1 }}>
      <View style={[s.canvas, { borderColor: c.border }]}>
        <ZoomableImage ref={zoom} paths={[current]} onScaleChange={setScale} />
      </View>

      {paths.length > 1 ? (
        <View style={s.pages}>
          <Round icon="chevron-back" label="Página anterior" disabled={page === 0} onPress={() => setPage(page - 1)} />
          <Text style={[s.pageText, { color: c.text }]} accessibilityLiveRegion="polite">Página {page + 1} de {paths.length}</Text>
          <Round icon="chevron-forward" label="Página seguinte" disabled={page >= paths.length - 1} onPress={() => setPage(page + 1)} />
        </View>
      ) : null}

      <View style={[s.controls, { backgroundColor: c.surface }]}>
        <Round icon="remove" label="Reduzir" disabled={scale <= 1.01} onPress={() => zoom.current?.zoomBy(1 / 1.4)} />
        <Pressable onPress={() => zoom.current?.reset()} accessibilityRole="button" accessibilityLabel="Ajustar à largura do ecrã" style={s.pct}>
          <Text style={[s.pctText, { color: c.text }]}>{Math.round(scale * 100)}%</Text>
          <Text style={[s.fit, { color: c.accent }]}>Ajustar</Text>
        </Pressable>
        <Round icon="add" label="Ampliar" onPress={() => zoom.current?.zoomBy(1.4)} />
        <Round icon={fullscreen ? 'contract' : 'expand'} label={fullscreen ? 'Sair do ecrã completo' : 'Ecrã completo'} onPress={onToggleFullscreen} />
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  canvas: { flex: 1, margin: 10, borderWidth: 1, borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  pages: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, paddingBottom: 6 },
  pageText: { fontSize: 15, fontWeight: '600' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingVertical: 10, paddingHorizontal: 12 },
  round: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  pct: { minWidth: 76, alignItems: 'center' },
  pctText: { fontSize: 18, fontWeight: '700' },
  fit: { fontSize: 11, fontWeight: '600' },
})
