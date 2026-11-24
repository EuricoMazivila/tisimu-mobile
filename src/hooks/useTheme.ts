import { useColorScheme } from 'react-native'
import { useAppSelector } from '../store/hooks'
import { darkColors, lightColors, type Colors } from '../theme'

/** Resolves the colour palette from the stored theme mode (and the system scheme in "system" mode). */
export function useTheme(): { colors: Colors; isDark: boolean } {
  const system = useColorScheme()
  const mode = useAppSelector((s) => s.settings.themeMode)
  const isDark = mode === 'dark' || (mode === 'system' && system === 'dark')
  return { colors: isDark ? darkColors : lightColors, isDark }
}

export const useColors = (): Colors => useTheme().colors
