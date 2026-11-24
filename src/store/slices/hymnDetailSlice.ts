import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getHymn, neighbours } from '../../services/hymnService'
import type { BookKey, Hymn } from '../../domain/types'

export interface HymnDetail {
  hymn: Hymn
  prev: string | null
  next: string | null
}

/** Loads a hymn plus the ids of the previous and next hymns. Resolves to null if it does not exist. */
export const fetchHymnDetail = createAsyncThunk<HymnDetail | null, { book: BookKey; id: string }>(
  'hymnDetail/fetch',
  async ({ book, id }) => {
    const [hymn, near] = await Promise.all([getHymn(book, id), neighbours(book, id)])
    return hymn ? { hymn, prev: near.prev, next: near.next } : null
  },
)

interface HymnDetailState {
  data: HymnDetail | null
  status: 'idle' | 'loading' | 'ready' | 'error'
  error: string | null
  requestId: string | null
}

const initialState: HymnDetailState = { data: null, status: 'idle', error: null, requestId: null }

const hymnDetailSlice = createSlice({
  name: 'hymnDetail',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHymnDetail.pending, (state, action) => {
        // keep the previous hymn on screen while the next one loads (smooth prev/next)
        state.status = 'loading'; state.error = null; state.requestId = action.meta.requestId
      })
      .addCase(fetchHymnDetail.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.data = action.payload; state.status = 'ready'
      })
      .addCase(fetchHymnDetail.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.data = null; state.status = 'error'; state.error = action.error.message ?? 'Unknown error'
      })
  },
})

export default hymnDetailSlice.reducer
