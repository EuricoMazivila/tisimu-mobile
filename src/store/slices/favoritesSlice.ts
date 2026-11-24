import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { clearFavorites as clearFavoritesDb, listFavorites, saveFavorite } from '../../services/hymnService'
import { bootstrapApp } from './appSlice'
import { favKey, type BookKey, type HymnSummary } from '../../domain/types'
import type { AppThunk, } from '../hooks'
import type { RootState } from '../store'

interface FavoritesState {
  /** keys ("book:id") of every favourite hymn */
  keys: string[]
  /** full records for the Favourites screen (null until loaded) */
  items: HymnSummary[] | null
  itemsStatus: 'idle' | 'loading' | 'ready' | 'error'
  itemsError: string | null
}

const initialState: FavoritesState = { keys: [], items: null, itemsStatus: 'idle', itemsError: null }

export const fetchFavoriteItems = createAsyncThunk('favorites/fetchItems', () => listFavorites())

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    favoriteSet(state, action: PayloadAction<{ book: BookKey; id: string; on: boolean }>) {
      const { book, id, on } = action.payload
      const key = favKey(book, id)
      const rest = state.keys.filter((k) => k !== key)
      state.keys = on ? [...rest, key] : rest
    },
    favoritesCleared(state) { state.keys = [] },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapApp.fulfilled, (state, { payload }) => { state.keys = payload.favoriteKeys })
      .addCase(fetchFavoriteItems.pending, (state) => { state.itemsStatus = 'loading'; state.itemsError = null })
      .addCase(fetchFavoriteItems.fulfilled, (state, { payload }) => { state.items = payload; state.itemsStatus = 'ready' })
      .addCase(fetchFavoriteItems.rejected, (state, action) => {
        state.itemsStatus = 'error'
        state.itemsError = action.error.message ?? 'Unknown error'
      })
  },
})

const { favoriteSet, favoritesCleared } = favoritesSlice.actions

export const selectFavoriteKeys = (state: RootState): string[] => state.favorites.keys
export const selectIsFavorite = (state: RootState, book: BookKey, id: string): boolean =>
  state.favorites.keys.includes(favKey(book, id))

/** Optimistically toggles a favourite; rolls back if saving to the database fails. */
export const toggleFavorite = (book: BookKey, id: string): AppThunk => (dispatch, getState) => {
  const on = !selectIsFavorite(getState(), book, id)
  dispatch(favoriteSet({ book, id, on }))
  saveFavorite(book, id, on).catch(() => dispatch(favoriteSet({ book, id, on: !on })))
}

/** Removes every favourite. */
export const clearAllFavorites = (): AppThunk => (dispatch) => {
  dispatch(favoritesCleared())
  clearFavoritesDb().catch(() => {})
}

export default favoritesSlice.reducer
