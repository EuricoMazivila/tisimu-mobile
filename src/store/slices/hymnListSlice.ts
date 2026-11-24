import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { listPage, type ListPage } from '../../services/hymnService'
import type { BookKey, ListFilter } from '../../domain/types'

interface FetchArgs { book: BookKey; filter: ListFilter; page: number }

/** Loads one page of a hymnal list (progressive loading, 20 hymns per page). */
export const fetchHymnPage = createAsyncThunk<ListPage, FetchArgs>(
  'hymnList/fetchPage',
  ({ book, filter, page }) => listPage(book, filter, page),
)

interface HymnListState {
  filter: ListFilter
  page: number
  data: ListPage | null
  status: 'idle' | 'loading' | 'ready' | 'error'
  error: string | null
  /** id of the latest request; older responses are ignored */
  requestId: string | null
}

const initialState: HymnListState = { filter: 'all', page: 0, data: null, status: 'idle', error: null, requestId: null }

const hymnListSlice = createSlice({
  name: 'hymnList',
  initialState,
  reducers: {
    /** Called when a hymnal list screen opens: back to the first page of "all". */
    listOpened() { return initialState },
    filterChanged(state, action: PayloadAction<ListFilter>) { state.filter = action.payload; state.page = 0 },
    pageChanged(state, action: PayloadAction<number>) { state.page = action.payload },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHymnPage.pending, (state, action) => {
        state.status = 'loading'; state.error = null; state.requestId = action.meta.requestId
      })
      .addCase(fetchHymnPage.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.data = action.payload; state.status = 'ready'
      })
      .addCase(fetchHymnPage.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.status = 'error'; state.error = action.error.message ?? 'Unknown error'
      })
  },
})

export const { listOpened, filterChanged, pageChanged } = hymnListSlice.actions
export default hymnListSlice.reducer
