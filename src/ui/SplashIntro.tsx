import React, { useEffect, useRef } from 'react'
import { ActivityIndicator, Animated, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import SkyBackground from './SkyBackground'
import { Cross, Dove, OpenBible, Rays } from './art'
import { fonts, palette } from '../theme'

/** Intro/splash page with a loading indicator. Fades out when `visible` becomes false. */
export default function SplashIntro({ visible }: { visible: boolean }) {
  const { width, height } = useWindowDimensions()
  const fade = useRef(new Animated.Value(1)).current
  const float = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 1800, useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 1800, useNativeDriver: true }),
      ]),
    ).start()
  }, [float])
  useEffect(() => {
    if (!visible) Animated.timing(fade, { toValue: 0, duration: 450, useNativeDriver: true }).start()
  }, [visible, fade])

  const land = width > height
  const titleSize = Math.min(land ? height * 0.14 : width * 0.17, 74)
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade }]} pointerEvents={visible ? 'auto' : 'none'} accessibilityLabel="Tisimu, Hinário Digital Cristão">
      <SkyBackground />
      <View style={[styles.col, { paddingTop: land ? 16 : height * 0.07 }]}>
        <Animated.View style={{ transform: [{ translateY: float.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) }] }}>
          <Dove width={Math.min(land ? height * 0.3 : width * 0.5, 200)} />
        </Animated.View>
        <Text style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.05, fontFamily: fonts.serif }]}>Tisimu</Text>
        <Text style={[styles.sub, { fontFamily: fonts.serif }]}>Hinário Digital Cristão</Text>
        <View style={styles.dots}><View style={styles.line} /><View style={styles.dot} /><View style={styles.line} /></View>
      </View>

      <View style={[styles.bible, { bottom: height * (land ? 0.2 : 0.27) }]} pointerEvents="none">
        <View style={{ position: 'absolute', bottom: 40, alignItems: 'center' }}><Rays size={width * 0.95} /></View>
        <View style={{ marginBottom: -6 }}><Cross size={26} color={palette.primaryDark} accent={palette.gold} /></View>
        <OpenBible width={Math.min(width * 0.78, 360)} />
      </View>

      <View style={[styles.verse, { bottom: land ? 12 : height * 0.05 }]}>
        <Text style={[styles.verseText, { fontFamily: fonts.serif }]}>“Cantai ao Senhor um cântico novo”</Text>
        <Text style={styles.verseRef}>Salmos 98:1</Text>
        <ActivityIndicator color="#FFFFFF" style={{ marginTop: 12 }} accessibilityLabel="A carregar" />
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  col: { alignItems: 'center', paddingHorizontal: 20 },
  title: { color: palette.primaryDark, fontWeight: '800', textAlign: 'center', marginTop: 6, textShadowColor: 'rgba(255,255,255,0.7)', textShadowRadius: 8 },
  sub: { color: palette.primary, fontSize: 19, fontStyle: 'italic', marginTop: 8 },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  line: { width: 36, height: 2, backgroundColor: palette.primaryDark, opacity: 0.6 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: palette.primaryDark },
  bible: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  verse: { position: 'absolute', left: 0, right: 0, alignItems: 'center', paddingHorizontal: 24 },
  verseText: { color: '#FFFFFF', fontSize: 20, fontStyle: 'italic', textAlign: 'center' },
  verseRef: { color: '#CFE2FA', fontSize: 15, marginTop: 4 },
})
