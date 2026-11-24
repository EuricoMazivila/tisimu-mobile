import type { BookKey, Hymn, HymnSummary, ListFilter } from '../domain/types'

export interface Page<T> { items: T[]; total: number }

/** Local data access. Implemented with SQLite (repository.ts); in memory on the web (repository.web.ts). */
export interface Repository {
  init(): Promise<void>
  list(book: BookKey, filter: ListFilter, limit: number, offset: number): Promise<Page<HymnSummary>>
  get(book: BookKey, id: string): Promise<Hymn | null>
  neighbours(book: BookKey, id: string): Promise<{ prev: string | null; next: string | null }>
  search(query: string, book: BookKey | null, limit: number): Promise<HymnSummary[]>
  favorites(): Promise<HymnSummary[]>
  favoriteKeys(): Promise<string[]>
  setFavorite(book: BookKey, id: string, on: boolean): Promise<void>
  clearFavorites(): Promise<void>
  addRecent(book: BookKey, id: string): Promise<void>
  getSetting(key: string): Promise<string | null>
  setSetting(key: string, value: string): Promise<void>
}

export const MAX_RECENTS = 50
