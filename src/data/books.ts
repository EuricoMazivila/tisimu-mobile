import type { BookInfo, BookKey } from '../domain/types'

export const BOOKS: Record<BookKey, BookInfo> = {
  tisimu: {
    key: 'tisimu',
    name: 'Tisimu ta Ivangeli',
    short: 'Tisimu ta Ivangeli',
    subtitle: 'Hinário da Igreja Metodista Unida, com partituras Tonic Sol-fa',
  },
  rindzelane: {
    key: 'rindzelane',
    name: 'Rindzelani (Tisimu Tiswa)',
    short: 'Rindzelani',
    subtitle: 'Cânticos de Tisimu Tiswa, incluindo os Milayo ya Khume',
  },
  mhalamhala: {
    key: 'mhalamhala',
    name: 'Mhalamala',
    short: 'Mhalamala',
    subtitle: 'Mhalamhala ya Evangeli — Tinsimu ta Vutomi, com hinos em Tsonga, Português e Inglês',
  },
}
