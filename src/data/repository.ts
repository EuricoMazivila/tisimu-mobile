import * as SQLite from 'expo-sqlite'
import { DATA_VERSION, buildRecords, norm, recordToHymn } from './seed'
import { MAX_RECENTS, type Page, type Repository } from './repository.types'
import type { BookKey, HymnSummary, ListFilter } from '../domain/types'

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null
const getDb = () => (dbPromise ??= SQLite.openDatabaseAsync('tisimu.db'))

interface SummaryRow { book: BookKey; id: string; title: string; has_score: number }
const toSummary = (r: SummaryRow): HymnSummary => ({ book: r.book, id: r.id, title: r.title, hasScore: !!r.has_score })
const COLS = 'h.book AS book, h.id AS id, h.title AS title, h.has_score AS has_score'

const SCHEMA = `
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY NOT NULL, value TEXT);
CREATE TABLE IF NOT EXISTS hymns (
  book TEXT NOT NULL, id TEXT NOT NULL, ord INTEGER NOT NULL, title TEXT NOT NULL, title_n TEXT NOT NULL,
  body TEXT NOT NULL, search TEXT NOT NULL, has_score INTEGER NOT NULL,
  PRIMARY KEY (book, id)
);
CREATE INDEX IF NOT EXISTS idx_hymns_ord ON hymns (book, ord);
CREATE TABLE IF NOT EXISTS favorites (book TEXT NOT NULL, id TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (book, id));
CREATE TABLE IF NOT EXISTS recents (book TEXT NOT NULL, id TEXT NOT NULL, opened INTEGER NOT NULL, PRIMARY KEY (book, id));
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY NOT NULL, value TEXT);
`

export const repository: Repository = {
  async init() {
    const db = await getDb()
    await db.execAsync(SCHEMA)
    const row = await db.getFirstAsync<{ value: string }>("SELECT value FROM meta WHERE key = 'data_version'")
    if (row?.value === String(DATA_VERSION)) return
    const records = buildRecords()
    await db.withTransactionAsync(async () => {
      await db.runAsync('DELETE FROM hymns')
      for (const r of records) {
        await db.runAsync(
          'INSERT INTO hymns (book, id, ord, title, title_n, body, search, has_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [r.book, r.id, r.ord, r.title, r.titleN, r.body, r.search, r.hasScore ? 1 : 0],
        )
      }
      await db.runAsync("INSERT OR REPLACE INTO meta (key, value) VALUES ('data_version', ?)", [String(DATA_VERSION)])
    })
  },

  async list(book: BookKey, filter: ListFilter, limit: number, offset: number): Promise<Page<HymnSummary>> {
    const db = await getDb()
    const from =
      filter === 'favs' ? 'FROM hymns h JOIN favorites f ON f.book = h.book AND f.id = h.id'
      : filter === 'recent' ? 'FROM hymns h JOIN recents r ON r.book = h.book AND r.id = h.id'
      : 'FROM hymns h'
    const order = filter === 'recent' ? 'r.opened DESC' : 'h.ord'
    const total = await db.getFirstAsync<{ n: number }>(`SELECT COUNT(*) AS n ${from} WHERE h.book = ?`, [book])
    const rows = await db.getAllAsync<SummaryRow>(
      `SELECT ${COLS} ${from} WHERE h.book = ? ORDER BY ${order} LIMIT ? OFFSET ?`, [book, limit, offset],
    )
    return { items: rows.map(toSummary), total: total?.n ?? 0 }
  },

  async get(book, id) {
    const db = await getDb()
    const r = await db.getFirstAsync<{ book: BookKey; id: string; title: string; body: string }>(
      'SELECT book, id, title, body FROM hymns WHERE book = ? AND id = ?', [book, id],
    )
    return r ? recordToHymn(r) : null
  },

  async neighbours(book, id) {
    const db = await getDb()
    const cur = await db.getFirstAsync<{ ord: number }>('SELECT ord FROM hymns WHERE book = ? AND id = ?', [book, id])
    if (!cur) return { prev: null, next: null }
    const prev = await db.getFirstAsync<{ id: string }>(
      'SELECT id FROM hymns WHERE book = ? AND ord < ? ORDER BY ord DESC LIMIT 1', [book, cur.ord])
    const next = await db.getFirstAsync<{ id: string }>(
      'SELECT id FROM hymns WHERE book = ? AND ord > ? ORDER BY ord ASC LIMIT 1', [book, cur.ord])
    return { prev: prev?.id ?? null, next: next?.id ?? null }
  },

  async search(query, book, limit) {
    const q = norm(query)
    if (!q) return []
    const db = await getDb()
    const bookSql = book ? 'AND h.book = ?' : ''
    const bookArg = book ? [book] : []
    const bookOrder = "CASE h.book WHEN 'tisimu' THEN 0 WHEN 'rindzelane' THEN 1 ELSE 2 END"
    if (/^\d+[a-z]?$/.test(q)) {
      const rows = await db.getAllAsync<SummaryRow>(
        `SELECT ${COLS} FROM hymns h WHERE h.id LIKE ? ${bookSql}
         ORDER BY (h.id = ?) DESC, ${bookOrder}, h.ord LIMIT ?`,
        [`${q}%`, ...bookArg, q, limit],
      )
      return rows.map(toSummary)
    }
    const tokens = q.split(' ')
    const where = tokens.map(() => 'h.search LIKE ?').join(' AND ')
    const rows = await db.getAllAsync<SummaryRow>(
      `SELECT ${COLS} FROM hymns h WHERE ${where} ${bookSql}
       ORDER BY CASE WHEN h.title_n LIKE ? THEN 0 WHEN h.title_n LIKE ? THEN 1 ELSE 2 END, ${bookOrder}, h.ord LIMIT ?`,
      [...tokens.map((t) => `%${t}%`), ...bookArg, `${q}%`, `%${q}%`, limit],
    )
    return rows.map(toSummary)
  },

  async favorites() {
    const db = await getDb()
    const rows = await db.getAllAsync<SummaryRow>(
      `SELECT ${COLS} FROM hymns h JOIN favorites f ON f.book = h.book AND f.id = h.id ORDER BY f.created DESC`)
    return rows.map(toSummary)
  },

  async favoriteKeys() {
    const db = await getDb()
    const rows = await db.getAllAsync<{ book: string; id: string }>('SELECT book, id FROM favorites')
    return rows.map((r) => `${r.book}:${r.id}`)
  },

  async setFavorite(book, id, on) {
    const db = await getDb()
    if (on) await db.runAsync('INSERT OR REPLACE INTO favorites (book, id, created) VALUES (?, ?, ?)', [book, id, Date.now()])
    else await db.runAsync('DELETE FROM favorites WHERE book = ? AND id = ?', [book, id])
  },

  async clearFavorites() {
    const db = await getDb()
    await db.runAsync('DELETE FROM favorites')
  },

  async addRecent(book, id) {
    const db = await getDb()
    await db.runAsync('INSERT OR REPLACE INTO recents (book, id, opened) VALUES (?, ?, ?)', [book, id, Date.now()])
    await db.runAsync(
      'DELETE FROM recents WHERE rowid NOT IN (SELECT rowid FROM recents ORDER BY opened DESC LIMIT ?)', [MAX_RECENTS])
  },

  async getSetting(key) {
    const db = await getDb()
    const r = await db.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key])
    return r?.value ?? null
  },

  async setSetting(key, value) {
    const db = await getDb()
    await db.runAsync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value])
  },
}
