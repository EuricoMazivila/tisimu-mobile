export type BookKey = 'rindzelane' | 'tisimu' | 'mhalamhala'
export const BOOK_KEYS: BookKey[] = ['tisimu', 'rindzelane', 'mhalamhala']
export const isBookKey = (v: unknown): v is BookKey => (BOOK_KEYS as unknown[]).includes(v)

export interface BookInfo {
  key: BookKey
  name: string
  /** short name, for labels */
  short: string
  subtitle: string
}

export interface VerseItem { k: 'v'; n: number; l: string[] }
export interface ChorusItem { k: 'c'; l: string[] }
export type Item = VerseItem | ChorusItem

/** Format of the source JSON files (src/data/*.json). */
export interface RawHymn {
  id: string
  t: string
  i: Item[]
  /** running text (items that are not hymns, e.g. Milayo ya Khume) */
  text?: string[]
  score?: string
  scores?: string[]
}

export interface Hymn {
  book: BookKey
  id: string
  title: string
  items: Item[]
  text?: string[]
  /** paths of the score images (Tonic Sol-fa); empty if there are none */
  scores: string[]
}

export interface HymnSummary {
  book: BookKey
  id: string
  title: string
  hasScore: boolean
}

export type ListFilter = 'all' | 'favs' | 'recent'
export type ThemeMode = 'system' | 'light' | 'dark'

/** Key identifying a hymn across both hymnals, e.g. "tisimu:12". */
export const favKey = (book: BookKey, id: string): string => `${book}:${id}`
