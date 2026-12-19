import React from 'react'
import Svg, { Circle, Defs, G, Line, LinearGradient, Path, RadialGradient, Rect, Stop, Ellipse } from 'react-native-svg'

/** White dove (Holy Spirit). */
export function Dove({ width = 180, tint = '#A9CCF0' }: { width?: number; tint?: string }) {
  return (
    <Svg width={width} height={(width * 150) / 240} viewBox="0 0 240 150">
      <Defs>
        <LinearGradient id="dv" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="1" stopColor="#E6F0FB" />
        </LinearGradient>
      </Defs>
      {/* back wing */}
      <Path d="M120 70 C110 38 84 16 46 6 C58 20 62 36 60 52 C48 44 34 42 20 44 C40 54 58 64 74 80 Z" fill="#F4F9FF" stroke={tint} strokeWidth={1.5} strokeLinejoin="round" />
      {/* tail */}
      <Path d="M74 92 C58 100 40 114 22 134 C48 132 70 124 92 106 Z" fill="url(#dv)" stroke={tint} strokeWidth={1.5} strokeLinejoin="round" />
      {/* body */}
      <Path d="M92 104 C112 118 142 110 158 90 C166 80 168 68 164 60 C156 52 140 56 126 62 C112 54 90 58 78 76 C82 86 86 96 92 104 Z" fill="url(#dv)" stroke={tint} strokeWidth={1.5} strokeLinejoin="round" />
      {/* head */}
      <Circle cx={170} cy={58} r={13} fill="#FFFFFF" stroke={tint} strokeWidth={1.5} />
      <Path d="M181 56 L196 60 L181 64 Z" fill="#E7B52E" />
      <Circle cx={174} cy={55} r={2} fill="#062B63" />
      {/* front wing */}
      <Path d="M132 74 C142 40 172 18 214 12 C202 26 198 42 202 56 C214 50 226 50 236 54 C216 62 198 74 184 92 C168 108 144 100 132 74 Z" fill="#FFFFFF" stroke={tint} strokeWidth={1.5} strokeLinejoin="round" />
      <Path d="M150 78 C164 58 182 42 206 30 M158 90 C176 72 196 62 220 58" stroke={tint} strokeWidth={1.2} fill="none" strokeLinecap="round" />
    </Svg>
  )
}

/** Christian cross. */
export function Cross({ size = 40, color = '#FFFFFF', accent }: { size?: number; color?: string; accent?: string }) {
  return (
    <Svg width={size} height={size * 1.3} viewBox="0 0 40 52">
      <Rect x={16} y={0} width={8} height={52} rx={2.5} fill={color} />
      <Rect x={2} y={14} width={36} height={8} rx={2.5} fill={color} />
      {accent ? <Circle cx={20} cy={18} r={2.2} fill={accent} /> : null}
    </Svg>
  )
}

/** Open Bible. */
export function OpenBible({ width = 280, glow = true }: { width?: number; glow?: boolean }) {
  return (
    <Svg width={width} height={(width * 130) / 300} viewBox="0 0 300 130">
      <Defs>
        <LinearGradient id="pg" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#F3EBD6" />
          <Stop offset="0.5" stopColor="#FFFDF5" />
          <Stop offset="1" stopColor="#F3EBD6" />
        </LinearGradient>
        <RadialGradient id="gl" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#FFE9A8" stopOpacity={0.95} />
          <Stop offset="1" stopColor="#FFE9A8" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      {glow ? <Ellipse cx={150} cy={52} rx={140} ry={50} fill="url(#gl)" /> : null}
      <Path d="M8 100 Q150 128 292 100 L292 114 Q150 142 8 114 Z" fill="#062B63" />
      <Path d="M150 104 C108 86 56 80 12 90 L12 30 C56 20 108 28 150 48 Z" fill="url(#pg)" stroke="#C9D3E3" strokeWidth={1.5} strokeLinejoin="round" />
      <Path d="M150 104 C192 86 244 80 288 90 L288 30 C244 20 192 28 150 48 Z" fill="url(#pg)" stroke="#C9D3E3" strokeWidth={1.5} strokeLinejoin="round" />
      <Path d="M150 48 L150 104" stroke="#B9C6DA" strokeWidth={2} />
      <G stroke="#9BB0CC" strokeWidth={1.4} strokeLinecap="round" fill="none">
        <Path d="M28 46 C62 40 100 46 134 60" /><Path d="M28 58 C62 52 100 58 134 72" /><Path d="M28 70 C62 64 100 70 134 84" />
        <Path d="M272 46 C238 40 200 46 166 60" /><Path d="M272 58 C238 52 200 58 166 72" /><Path d="M272 70 C238 64 200 70 166 84" />
      </G>
    </Svg>
  )
}

/** Musical note. */
export function MusicNote({ size = 44, color = '#064A9B' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path d="M18 8 L40 4 L40 32 A7 6 0 1 1 36 26.4 L36 12 L22 14.6 L22 38 A7 6 0 1 1 18 32.4 Z" fill={color} />
    </Svg>
  )
}

/** Rays of light (decorative, drawn behind other elements). */
export function Rays({ size = 320, color = '#FFFFFF', opacity = 0.28 }: { size?: number; color?: string; opacity?: number }) {
  const rays = Array.from({ length: 14 }, (_, i) => (i * 180) / 13)
  return (
    <Svg width={size} height={size / 2} viewBox="-100 -100 200 100">
      {rays.map((a) => (
        <Line key={a} x1={0} y1={0} x2={-100 * Math.cos((a * Math.PI) / 180)} y2={-100 * Math.sin((a * Math.PI) / 180)} stroke={color} strokeOpacity={opacity} strokeWidth={5} />
      ))}
    </Svg>
  )
}

/** Logo: open Bible with a cross (settings footer). */
export function Logo({ width = 120, color = '#064A9B' }: { width?: number; color?: string }) {
  return (
    <Svg width={width} height={width * 0.78} viewBox="0 0 120 94">
      <Rect x={56} y={0} width={8} height={38} rx={2} fill={color} />
      <Rect x={46} y={9} width={28} height={7} rx={2} fill={color} />
      <Path d="M60 90 C44 76 22 70 4 74 L4 42 C22 38 44 44 60 56 C76 44 98 38 116 42 L116 74 C98 70 76 76 60 90 Z" fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M60 56 L60 88" stroke={color} strokeWidth={4} />
    </Svg>
  )
}

/** App emblem: music staff, golden cross above it and a pair of notes (same drawing as the app icon). */
export function StaffLogo({ width = 300, line = '#064A9B', note = '#062B63', outline = '#FFFFFF' }: { width?: number; line?: string; note?: string; outline?: string }) {
  const d = 'M18 8 L40 4 L40 32 A7 6 0 1 1 36 26.4 L36 12 L22 14.6 L22 38 A7 6 0 1 1 18 32.4 Z'
  return (
    <Svg width={width} height={(width * 660) / 780} viewBox="122 140 780 660">
      {[0, 1, 2, 3, 4].map((i) => (
        <Path key={i} d={`M150 ${480 + i * 62}H874`} stroke={line} strokeWidth={12} strokeLinecap="round" opacity={0.85} />
      ))}
      <Rect x={486} y={150} width={52} height={300} rx={10} fill="#E7B52E" />
      <Rect x={424} y={228} width={176} height={52} rx={10} fill="#E7B52E" />
      <G transform="translate(317 438) scale(8)">
        <Path d={d} fill="none" stroke={outline} strokeWidth={2} strokeLinejoin="round" />
        <Path d={d} fill={note} />
      </G>
    </Svg>
  )
}
