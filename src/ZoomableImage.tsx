import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, GestureResponderEvent, Image, NativeTouchEvent, PanResponder, StyleSheet, View } from 'react-native'
import SCORES from './scores'

const MAX_SCALE = 5
const GAP = 14 // gap between images (when there is more than one)

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))
const touchDist = (a: NativeTouchEvent, b: NativeTouchEvent): number => Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY)

function sizeOf(path: string) {
  const e = SCORES[path]
  return { w: e.w, h: e.h, src: e.src }
}

// Translation limits for content (cw x ch) at zoom s inside a viewport (vw x vh).
export function clampTranslation(
  tx: number, ty: number, s: number, vw: number, vh: number, cw: number, ch: number,
): { tx: number; ty: number } {
  const w = cw * s
  const h = ch * s
  return {
    tx: w <= vw ? 0 : clamp(tx, vw - w, 0),
    ty: h <= vh ? 0 : clamp(ty, vh - h, 0),
  }
}

/**
 * Imperative handle: lets the parent zoom or reset the image from buttons.
 * The component itself shows one or more images fitted to the screen width,
 * with two-finger pinch zoom, one-finger pan and double tap to zoom in/reset.
 */
export interface ZoomHandle {
  zoomBy: (factor: number) => void
  reset: () => void
}

interface Props {
  paths: string[]
  /** called whenever the zoom level changes (1 = fitted to width) */
  onScaleChange?: (scale: number) => void
}

const ZoomableImage = forwardRef<ZoomHandle, Props>(function ZoomableImage({ paths, onScaleChange }, ref) {
  const [box, setBox] = useState({ w: 0, h: 0 })
  const containerRef = useRef<React.ElementRef<typeof View>>(null)
  const origin = useRef({ x: 0, y: 0 })

  const images = useMemo(() => paths.map(sizeOf), [paths])

  // content dimensions when fitted to width
  const layout = useMemo(() => {
    if (!box.w) return { items: [], ch: 0 }
    let y = 0
    const items = images.map((im) => {
      const h = (box.w * im.h) / im.w
      const it = { src: im.src, top: y, height: h }
      y += h + GAP
      return it
    })
    return { items, ch: Math.max(0, y - GAP) }
  }, [images, box.w])

  const t = useRef({ s: 1, tx: 0, ty: 0 }).current
  const scale = useRef(new Animated.Value(1)).current
  const tX = useRef(new Animated.Value(0)).current
  const tY = useRef(new Animated.Value(0)).current

  const onScaleRef = useRef(onScaleChange)
  onScaleRef.current = onScaleChange
  const dims = useRef({ vw: 0, vh: 0, cw: 0, ch: 0 })
  dims.current = { vw: box.w, vh: box.h, cw: box.w, ch: layout.ch }

  const apply = useCallback(() => {
    const { vw, vh, cw, ch } = dims.current
    const c = clampTranslation(t.tx, t.ty, t.s, vw, vh, cw, ch)
    t.tx = c.tx
    t.ty = c.ty
    // RN scales around the centre: compensate so the origin is the top-left corner
    scale.setValue(t.s)
    tX.setValue(t.tx + (cw * (t.s - 1)) / 2)
    tY.setValue(t.ty + (ch * (t.s - 1)) / 2)
    onScaleRef.current?.(t.s)
  }, [scale, t, tX, tY])

  useImperativeHandle(ref, () => ({
    zoomBy: (factor: number) => {
      const { vw, vh } = dims.current
      const s = clamp(t.s * factor, 1, MAX_SCALE)
      const cx = (vw / 2 - t.tx) / t.s
      const cy = (vh / 2 - t.ty) / t.s
      t.s = s
      t.tx = vw / 2 - cx * s
      t.ty = vh / 2 - cy * s
      apply()
    },
    reset: () => { t.s = 1; t.tx = 0; t.ty = 0; apply() },
  }), [apply, t])

  // reset when the hymn changes or the screen rotates
  useEffect(() => {
    t.s = 1; t.tx = 0; t.ty = 0
    apply()
  }, [paths, box.w, box.h, layout.ch, apply, t])

  const g = useRef({ n: 0, s0: 1, tx0: 0, ty0: 0, d0: 0, mx0: 0, my0: 0, px0: 0, py0: 0, startT: 0, travel: 0, lastTap: 0 }).current

  const rebase = (touches: readonly NativeTouchEvent[]) => {
    g.n = touches.length
    g.s0 = t.s; g.tx0 = t.tx; g.ty0 = t.ty
    if (touches.length >= 2) {
      g.d0 = touchDist(touches[0], touches[1])
      g.mx0 = (touches[0].pageX + touches[1].pageX) / 2 - origin.current.x
      g.my0 = (touches[0].pageY + touches[1].pageY) / 2 - origin.current.y
    } else if (touches.length === 1) {
      g.px0 = touches[0].pageX
      g.py0 = touches[0].pageY
    }
  }

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (e: GestureResponderEvent) => {
          containerRef.current?.measureInWindow((x: number, y: number) => { origin.current = { x, y } })
          g.startT = Date.now()
          g.travel = 0
          rebase(e.nativeEvent.touches)
        },
        onPanResponderMove: (e: GestureResponderEvent) => {
          const touches = e.nativeEvent.touches
          if (touches.length !== g.n) rebase(touches)
          if (touches.length >= 2) {
            const d = touchDist(touches[0], touches[1])
            const mx = (touches[0].pageX + touches[1].pageX) / 2 - origin.current.x
            const my = (touches[0].pageY + touches[1].pageY) / 2 - origin.current.y
            const s = clamp(g.s0 * (d / (g.d0 || 1)), 1, MAX_SCALE)
            // content point that was under the centre of the fingers at the start
            const cx = (g.mx0 - g.tx0) / g.s0
            const cy = (g.my0 - g.ty0) / g.s0
            t.s = s
            t.tx = mx - cx * s
            t.ty = my - cy * s
            g.travel += 10
          } else if (touches.length === 1) {
            const dx = touches[0].pageX - g.px0
            const dy = touches[0].pageY - g.py0
            g.travel = Math.max(g.travel, Math.hypot(dx, dy))
            t.tx = g.tx0 + dx
            t.ty = g.ty0 + dy
          }
          apply()
        },
        onPanResponderRelease: () => {
          const now = Date.now()
          const isTap = g.travel < 8 && now - g.startT < 250
          if (isTap) {
            if (now - g.lastTap < 300) {
              // double tap: zoom in at the tapped point, or reset
              if (t.s > 1.05) {
                t.s = 1; t.tx = 0; t.ty = 0
              } else {
                const px = g.px0 - origin.current.x
                const py = g.py0 - origin.current.y
                const s = 2.5
                const cx = (px - t.tx) / t.s
                const cy = (py - t.ty) / t.s
                t.s = s
                t.tx = px - cx * s
                t.ty = py - cy * s
              }
              apply()
              g.lastTap = 0
            } else {
              g.lastTap = now
            }
          }
          g.n = 0
        },
        onPanResponderTerminate: () => { g.n = 0 },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [apply]
  )

  return (
    <View
      ref={containerRef}
      style={s.container}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout
        setBox({ w: width, h: height })
        containerRef.current?.measureInWindow((x: number, y: number) => { origin.current = { x, y } })
      }}
      {...responder.panHandlers}
    >
      {box.w > 0 && (
        <Animated.View
          style={{
            position: 'absolute', left: 0, top: 0, width: box.w, height: layout.ch,
            transform: [{ translateX: tX }, { translateY: tY }, { scale }],
          }}
        >
          {layout.items.map((it, i) => (
            <Image
              key={i}
              source={it.src}
              resizeMode="contain"
              style={{ position: 'absolute', left: 0, top: it.top, width: box.w, height: it.height }}
            />
          ))}
        </Animated.View>
      )}
    </View>
  )
})

export default ZoomableImage

const s = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden', backgroundColor: '#ffffff' },
})
