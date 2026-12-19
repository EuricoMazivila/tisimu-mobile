import tisimuRaw from './hymns.json'
import rindzelaneRaw from './rindzelane.json'
import mhalamhalaRaw from './mhalamhala.json'
import type { BookKey, Hymn, RawHymn } from '../domain/types'

/** Bump when the source JSON files change: the database is rebuilt. */
export const DATA_VERSION = 10

export const norm = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export interface HymnRecord {
  book: BookKey
  id: string
  ord: number
  title: string
  titleN: string
  /** JSON with { items, text, scores } */
  body: string
  /** normalized title + lyrics, used for searching */
  search: string
  hasScore: boolean
}

const SOURCES: [BookKey, RawHymn[]][] = [
  ['tisimu', tisimuRaw as RawHymn[]],
  ['rindzelane', rindzelaneRaw as RawHymn[]],
  ['mhalamhala', mhalamhalaRaw as RawHymn[]],
]

export const scoresOf = (h: RawHymn): string[] => h.scores ?? (h.score ? [h.score] : [])

export function buildRecords(): HymnRecord[] {
  const out: HymnRecord[] = []
  for (const [book, list] of SOURCES) {
    list.forEach((h, ord) => {
      const lines = [...h.i.flatMap((it) => it.l), ...(h.text ?? [])]
      const scores = scoresOf(h)
      out.push({
        book,
        id: h.id,
        ord,
        title: h.t,
        titleN: norm(h.t),
        body: JSON.stringify({ items: h.i, text: h.text, scores }),
        search: norm(`${h.t} ${lines.join(' ')}`),
        hasScore: scores.length > 0,
      })
    })
  }
  return out
}

export function recordToHymn(r: Pick<HymnRecord, 'book' | 'id' | 'title' | 'body'>): Hymn {
  const b = JSON.parse(r.body) as Pick<Hymn, 'items' | 'text' | 'scores'>
  return { book: r.book, id: r.id, title: r.title, items: b.items, text: b.text, scores: b.scores }
}

/** Items that are not hymns (running text) do not count towards the number of hymns. */
export const isSong = (h: RawHymn): boolean => !h.text
export const songCount = (book: BookKey): number =>
  (SOURCES.find(([k]) => k === book)?.[1] ?? []).filter(isSong).length
