import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import AppHeader from '../src/ui/AppHeader'
import FilterChips from '../src/ui/FilterChips'
import HymnListItem from '../src/ui/HymnListItem'
import HymnSearchBar from '../src/ui/HymnSearchBar'
import { EmptyState, ErrorState, LoadingState } from '../src/ui/StateView'
import { BOOKS } from '../src/data/books'
import { isBookKey } from '../src/domain/types'
import { openHymn } from '../src/ui/nav'
import { useColors } from '../src/hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../src/store/hooks'
import { runSearch, scopeChanged, searchCleared, searchOpened, type SearchScope } from '../src/store/slices/searchSlice'

const SCOPES: { value: SearchScope; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'tisimu', label: BOOKS.tisimu.short },
  { value: 'rindzelane', label: BOOKS.rindzelane.short },
  { value: 'mhalamhala', label: BOOKS.mhalamhala.short },
]

export default function SearchScreen() {
  const params = useLocalSearchParams<{ q?: string; book?: string }>()
  const c = useColors()
  const router = useRouter()
  const [query, setQuery] = useState(typeof params.q === 'string' ? params.q : '')
  const [debounced, setDebounced] = useState(query)
  const dispatch = useAppDispatch()
  const { scope, results, status, error } = useAppSelector((s) => s.search)

  // open with the hymnal passed by the caller (if any) as the search scope
  useEffect(() => { dispatch(searchOpened(isBookKey(params.book) ? params.book : 'all')) }, [dispatch, params.book])

  // debounce typing so the database is not queried on every key press
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 180)
    return () => clearTimeout(t)
  }, [query])

  const search = useCallback(() => {
    if (debounced.trim()) dispatch(runSearch({ query: debounced, scope }))
    else dispatch(searchCleared())
  }, [dispatch, debounced, scope])
  useEffect(() => { search() }, [search])

  const typing = query !== debounced

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader title="Pesquisa" back />
      <View style={s.bar}><HymnSearchBar value={query} onChangeText={setQuery} autoFocus placeholder="Número, título ou palavra…" /></View>
      <FilterChips options={SCOPES} value={scope} onChange={(v) => dispatch(scopeChanged(v))} />

      <View style={{ flex: 1, marginTop: 8 }}>
        {!query.trim() ? (
          <EmptyState icon="search" title="Pesquise nos hinários" text="Escreva o número, o título ou uma palavra da letra." />
        ) : status === 'error' ? (
          <ErrorState message={error ?? undefined} onRetry={search} />
        ) : !results || typing ? (
          <LoadingState label="A pesquisar…" />
        ) : results.length === 0 ? (
          <EmptyState icon="alert-circle-outline" title="Nenhum resultado" text={`Não encontrámos “${query.trim()}”. Tente outra palavra ou outro número.`} />
        ) : (
          <>
            <FlatList
              data={results}
              keyExtractor={(h) => `${h.book}:${h.id}`}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => <HymnListItem hymn={item} showBook favorite={false} onPress={() => openHymn(router, item.book, item.id)} />}
            />
            <View style={[s.banner, { backgroundColor: c.successBg }]} accessibilityLiveRegion="polite">
              <Ionicons name="checkmark-circle" size={22} color={c.success} />
              <Text style={[s.bannerText, { color: c.success }]}>{results.length} {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}</Text>
            </View>
          </>
        )}
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  bar: { padding: 16, paddingBottom: 10 },
  banner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, margin: 12, borderRadius: 14, paddingVertical: 12 },
  bannerText: { fontSize: 16, fontWeight: '600' },
})
