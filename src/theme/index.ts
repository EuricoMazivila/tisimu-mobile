import { Platform } from 'react-native'

export const palette = {
  primary: '#064A9B',
  primaryDark: '#062B63',
  secondary: '#1683E8',
  light: '#DCEEFF',
  white: '#FFFFFF',
  gray: '#F4F7FB',
  gold: '#E7B52E',
}

export interface Colors {
  bg: string
  surface: string
  card: string
  text: string
  muted: string
  border: string
  primary: string
  onPrimary: string
  accent: string
  tint: string
  gold: string
  heart: string
  success: string
  successBg: string
  headerFrom: string
  headerTo: string
}

export const lightColors: Colors = {
  bg: palette.white,
  surface: palette.gray,
  card: palette.white,
  text: '#0E2240',
  muted: '#5A6B84',
  border: '#DDE6F2',
  primary: palette.primary,
  onPrimary: palette.white,
  accent: palette.secondary,
  tint: palette.light,
  gold: palette.gold,
  heart: '#E0334C',
  success: '#1D7A45',
  successBg: '#DDF3E5',
  headerFrom: palette.primary,
  headerTo: palette.primaryDark,
}

export const darkColors: Colors = {
  bg: '#0A1526',
  surface: '#0E1D33',
  card: '#13294A',
  text: '#EAF1FB',
  muted: '#9DB2CF',
  border: '#22406B',
  primary: '#4DA3F5',
  onPrimary: '#06182F',
  accent: '#4DA3F5',
  tint: '#16335E',
  gold: palette.gold,
  heart: '#FF6B80',
  success: '#7BE0A0',
  successBg: '#123A28',
  headerFrom: '#0A3C82',
  headerTo: '#062B63',
}

export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, "Times New Roman", serif' }) as string,
}

export const radius = { sm: 10, md: 16, lg: 22 }

/** Available lyric font sizes (px); labels are shown in the UI. */
export const FONT_SIZES = [
  { value: 16, label: 'Pequeno' },
  { value: 18, label: 'Normal' },
  { value: 21, label: 'Grande' },
  { value: 24, label: 'Muito grande' },
  { value: 28, label: 'Enorme' },
]
export const DEFAULT_FONT_SIZE = 18
export const fontSizeLabel = (v: number): string => FONT_SIZES.find((f) => f.value === v)?.label ?? 'Normal'
