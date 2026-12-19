// Web version (preview and tests): same interface, data kept in memory and localStorage.
// Android and iOS use repository.ts (SQLite).
import { buildRecords, norm, recordToHymn, type HymnRecord } from './seed'
import { MAX_RECENTS, type Page, type Repository } from './repository.types'
import { BOOK_KEYS, type BookKey, type HymnSummary, type ListFilter } from '../domain/types'

let records: HymnRecord[] = []
const summary = (r: HymnRecord): HymnSummary => ({ book: r.book, id: r.id, title: r.title, hasScore: r.hasScore })
const byOrd = (book: BookKey) => records.filter((r) => r.book === book)

function read<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback } catch { return fallback }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage unavailable */ }
}

type Stamped = { book: BookKey; id: string; t: number }
const favs = (): Stamped[] => read<Stamped[]>('tx:favs', [])
const recents = (): Stamped[] => read<Stamped[]>('tx:recents', [])
const find = (book: BookKey, id: string) => records.find((r) => r.book === book && r.id === id)

export const repository: Repository = {
  async init() { records = buildRecords() },

  async list(book: BookKey, filter: ListFilter, limit: number, offset: number): Promise<Page<HymnSummary>> {
    let rows: HymnRecord[]
    if (filter === 'all') rows = byOrd(book)
    else {
      const src = (filter === 'favs' ? favs() : recents()).filter((s) => s.book === book)
      if (filter === 'recent') src.sort((a, b) => b.t - a.t)
      else src.sort((a, b) => (find(book, a.id)?.ord ?? 0) - (find(book, b.id)?.ord ?? 0))
      rows = src.map((s) => find(s.book, s.id)).filter((r): r is HymnRecord => !!r)
    }
    return { items: rows.slice(offset, offset + limit).map(summary), total: rows.length }
  },

  async get(book, id) { const r = find(book, id); return r ? recordToHymn(r) : null },

  async neighbours(book, id) {
    const list = byOrd(book); const ix = list.findIndex((r) => r.id === id)
    return { prev: ix > 0 ? list[ix - 1].id : null, next: ix >= 0 && ix < list.length - 1 ? list[ix + 1].id : null }
  },

  async search(query, book, limit) {
    const q = norm(query)
    if (!q) return []
    const pool = records.filter((r) => !book || r.book === book)
    const rank = (r: HymnRecord) => BOOK_KEYS.indexOf(r.book)
    let res: HymnRecord[]
    if (/^\d+[a-z]?$/.test(q)) {
      res = pool.filter((r) => r.id.startsWith(q)).sort((a, b) => Number(b.id === q) - Number(a.id === q) || rank(a) - rank(b) || a.ord - b.ord)
    } else {
      const tokens = q.split(' ')
      const score = (r: HymnRecord) => (r.titleN.startsWith(q) ? 0 : r.titleN.includes(q) ? 1 : 2)
      res = pool.filter((r) => tokens.every((t) => r.search.includes(t))).sort((a, b) => score(a) - score(b) || rank(a) - rank(b) || a.ord - b.ord)
    }
    return res.slice(0, limit).map(summary)
  },

  async favorites() {
    return favs().sort((a, b) => b.t - a.t).map((s) => find(s.book, s.id)).filter((r): r is HymnRecord => !!r).map(summary)
  },
  async favoriteKeys() { return favs().map((s) => `${s.book}:${s.id}`) },
  async setFavorite(book, id, on) {
    const rest = favs().filter((s) => !(s.book === book && s.id === id))
    write('tx:favs', on ? [...rest, { book, id, t: Date.now() }] : rest)
  },
  async clearFavorites() { write('tx:favs', []) },
  async addRecent(book, id) {
    const rest = recents().filter((s) => !(s.book === book && s.id === id))
    write('tx:recents', [{ book, id, t: Date.now() }, ...rest].slice(0, MAX_RECENTS))
  },
  async getSetting(key) { return read<Record<string, string>>('tx:settings', {})[key] ?? null },
  async setSetting(key, value) { write('tx:settings', { ...read<Record<string, string>>('tx:settings', {}), [key]: value }) },
}
