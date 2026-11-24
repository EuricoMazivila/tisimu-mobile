import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { searchHymns } from '../../services/hymnService'
import type { BookKey, HymnSummary } from '../../domain/types'

export type SearchScope = 'all' | BookKey

/** Searches by number, title or lyric words, in one hymnal or in both. */
export const runSearch = createAsyncThunk<HymnSummary[], { query: string; scope: SearchScope }>(
  'search/run',
  ({ query, scope }) => searchHymns(query, scope === 'all' ? null : scope),
)

interface SearchState {
  scope: SearchScope
  /** null when there is nothing to search for */
  results: HymnSummary[] | null
  status: 'idle' | 'loading' | 'ready' | 'error'
  error: string | null
  requestId: string | null
}

const initialState: SearchState = { scope: 'all', results: null, status: 'idle', error: null, requestId: null }

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    searchOpened(_state, action: PayloadAction<SearchScope>) { return { ...initialState, scope: action.payload } },
    scopeChanged(state, action: PayloadAction<SearchScope>) { state.scope = action.payload },
    searchCleared(state) { state.results = null; state.status = 'idle'; state.error = null; state.requestId = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(runSearch.pending, (state, action) => {
        state.status = 'loading'; state.error = null; state.requestId = action.meta.requestId
      })
      .addCase(runSearch.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.results = action.payload; state.status = 'ready'
      })
      .addCase(runSearch.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.status = 'error'; state.error = action.error.message ?? 'Unknown error'
      })
  },
})

export const { searchOpened, scopeChanged, searchCleared } = searchSlice.actions
export default searchSlice.reducer
