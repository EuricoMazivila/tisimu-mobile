import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getSetting, initData, loadFavoriteKeys } from '../../services/hymnService'
import { FONT_SIZES } from '../../theme'
import type { ThemeMode } from '../../domain/types'

export interface BootstrapResult {
  themeMode: ThemeMode | null
  fontSize: number | null
  favoriteKeys: string[]
}

/** Opens (and seeds) the local database, then loads persisted settings and favourites. */
export const bootstrapApp = createAsyncThunk<BootstrapResult>('app/bootstrap', async () => {
  await initData()
  const [theme, size, favoriteKeys] = await Promise.all([getSetting('theme'), getSetting('fontSize'), loadFavoriteKeys()])
  const themeMode = theme === 'light' || theme === 'dark' || theme === 'system' ? theme : null
  const n = Number(size)
  const fontSize = FONT_SIZES.some((f) => f.value === n) ? n : null
  return { themeMode, fontSize, favoriteKeys }
})

interface AppState {
  status: 'idle' | 'loading' | 'ready' | 'error'
  error: string | null
}

const initialState: AppState = { status: 'idle', error: null }

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapApp.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(bootstrapApp.fulfilled, (state) => { state.status = 'ready' })
      .addCase(bootstrapApp.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.error.message ?? 'Unknown error'
      })
  },
})

export default appSlice.reducer
