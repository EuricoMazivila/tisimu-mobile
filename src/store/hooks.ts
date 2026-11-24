import { useDispatch, useSelector } from 'react-redux'
import type { ThunkAction, UnknownAction } from '@reduxjs/toolkit'
import type { AppDispatch, RootState } from './store'

/** Typed versions of the react-redux hooks. */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

/** Hand-written thunk (used for optimistic updates with rollback). */
export type AppThunk = ThunkAction<void, RootState, unknown, UnknownAction>
