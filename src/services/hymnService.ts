import { repository as repo } from '../data/repository'
import { BOOKS } from '../data/books'
import { songCount } from '../data/seed'
import type { BookInfo, BookKey, Hymn, HymnSummary, ListFilter } from '../domain/types'

export const PAGE_SIZE = 20
export const SEARCH_LIMIT = 100

export interface ListPage {
  items: HymnSummary[]
  total: number
  page: number
  pages: number
  from: number
  to: number
}

export const initData = () => repo.init()

export const bookInfo = (key: BookKey): BookInfo & { count: number } => ({ ...BOOKS[key], count: songCount(key) })

export async function listPage(book: BookKey, filter: ListFilter, page: number): Promise<ListPage> {
  const { items, total } = await repo.list(book, filter, PAGE_SIZE, page * PAGE_SIZE)
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  return { items, total, page, pages, from: total === 0 ? 0 : page * PAGE_SIZE + 1, to: page * PAGE_SIZE + items.length }
}

export const getHymn = (book: BookKey, id: string): Promise<Hymn | null> => repo.get(book, id)
export const neighbours = (book: BookKey, id: string) => repo.neighbours(book, id)
export const markOpened = (book: BookKey, id: string) => repo.addRecent(book, id)
export const searchHymns = (q: string, book: BookKey | null) => repo.search(q, book, SEARCH_LIMIT)
export const listFavorites = () => repo.favorites()
export const loadFavoriteKeys = () => repo.favoriteKeys()
export const saveFavorite = (book: BookKey, id: string, on: boolean) => repo.setFavorite(book, id, on)
export const clearFavorites = () => repo.clearFavorites()
export const getSetting = (k: string) => repo.getSetting(k)
export const setSetting = (k: string, v: string) => repo.setSetting(k, v)

/** Plain text used when sharing a hymn. */
export function shareText(h: Hymn): string {
  const name = BOOKS[h.book].short
  if (h.text) return `${h.title} (${name})\n\n${h.text.join('\n\n')}`
  const first = h.items.find((i) => i.k === 'c' && i.l.length)?.l
  const body = h.items
    .map((i) => (i.k === 'v' ? `${i.n}. ` : 'Coro: ') + (i.l.length ? i.l : first ?? []).join('\n'))
    .join('\n\n')
  return `${h.id}. ${h.title} (${name})\n\n${body}`
}
