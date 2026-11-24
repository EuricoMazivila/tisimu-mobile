import React from 'react'
import { StyleSheet, View } from 'react-native'
import Svg, { Defs, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg'

/** Blue sky with natural light and a blue wave at the bottom; used on the splash screen. */
export default function SkyBackground({ sunY = 0.66, wave = 0.18 }: { sunY?: number; wave?: number }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 100 200" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#7DBBF7" />
            <Stop offset="0.45" stopColor="#CFE7FF" />
            <Stop offset="0.75" stopColor="#FFF1CC" />
            <Stop offset="1" stopColor="#F6C85F" />
          </LinearGradient>
          <RadialGradient id="sun" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.95} />
            <Stop offset="0.4" stopColor="#FFE8A0" stopOpacity={0.6} />
            <Stop offset="1" stopColor="#FFE8A0" stopOpacity={0} />
          </RadialGradient>
          <LinearGradient id="wv" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#0A5DB8" />
            <Stop offset="1" stopColor="#062B63" />
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={100} height={200} fill="url(#sky)" />
        <Rect x={-30} y={sunY * 200 - 60} width={160} height={120} fill="url(#sun)" />
        <Path d={`M0 ${200 - wave * 200} C25 ${200 - wave * 200 - 14} 60 ${200 - wave * 200 + 10} 100 ${200 - wave * 200 - 6} L100 200 L0 200 Z`} fill="url(#wv)" />
      </Svg>
    </View>
  )
}
