import type { ImperativeRouter as Router } from 'expo-router'
import type { BookKey } from '../domain/types'

export const openHymn = (router: Router, book: BookKey, id: string) =>
  router.push({ pathname: '/hymn/[book]/[id]', params: { book, id } })

export const openScore = (router: Router, book: BookKey, id: string) =>
  router.push({ pathname: '/score/[book]/[id]', params: { book, id } })

export const openBook = (router: Router, book: BookKey) =>
  router.push({ pathname: '/hymnals/[book]', params: { book } })
