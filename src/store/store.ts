import { configureStore } from '@reduxjs/toolkit'
import appReducer from './slices/appSlice'
import settingsReducer from './slices/settingsSlice'
import favoritesReducer from './slices/favoritesSlice'
import hymnListReducer from './slices/hymnListSlice'
import searchReducer from './slices/searchSlice'
import hymnDetailReducer from './slices/hymnDetailSlice'

export const store = configureStore({
  reducer: {
    app: appReducer,
    settings: settingsReducer,
    favorites: favoritesReducer,
    hymnList: hymnListReducer,
    search: searchReducer,
    hymnDetail: hymnDetailReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
