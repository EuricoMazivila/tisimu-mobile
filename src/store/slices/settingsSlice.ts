import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { setSetting } from '../../services/hymnService'
import { DEFAULT_FONT_SIZE } from '../../theme'
import { bootstrapApp } from './appSlice'
import type { AppThunk } from '../hooks'
import type { ThemeMode } from '../../domain/types'

interface SettingsState {
  themeMode: ThemeMode
  fontSize: number
}

const initialState: SettingsState = { themeMode: 'system', fontSize: DEFAULT_FONT_SIZE }

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    themeModeChanged(state, action: PayloadAction<ThemeMode>) { state.themeMode = action.payload },
    fontSizeChanged(state, action: PayloadAction<number>) { state.fontSize = action.payload },
  },
  extraReducers: (builder) => {
    builder.addCase(bootstrapApp.fulfilled, (state, { payload }) => {
      if (payload.themeMode) state.themeMode = payload.themeMode
      if (payload.fontSize) state.fontSize = payload.fontSize
    })
  },
})

const { themeModeChanged, fontSizeChanged } = settingsSlice.actions

/** Updates the theme in the store immediately and persists it in the background. */
export const setThemeMode = (mode: ThemeMode): AppThunk => (dispatch) => {
  dispatch(themeModeChanged(mode))
  setSetting('theme', mode).catch(() => {})
}

/** Updates the lyric font size in the store immediately and persists it in the background. */
export const setFontSize = (size: number): AppThunk => (dispatch) => {
  dispatch(fontSizeChanged(size))
  setSetting('fontSize', String(size)).catch(() => {})
}

export default settingsSlice.reducer
