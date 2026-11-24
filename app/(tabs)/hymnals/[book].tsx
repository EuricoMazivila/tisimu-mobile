import React, { useCallback, useEffect } from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router'
import AppHeader, { HeaderIcon } from '../../../src/ui/AppHeader'
import FilterChips from '../../../src/ui/FilterChips'
import HymnListItem from '../../../src/ui/HymnListItem'
import ListPager from '../../../src/ui/ListPager'
import { EmptyState, ErrorState, LoadingState } from '../../../src/ui/StateView'
import { bookInfo } from '../../../src/services/hymnService'
import { isBookKey, type ListFilter } from '../../../src/domain/types'
import { openHymn } from '../../../src/ui/nav'
import { useColors } from '../../../src/hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../../../src/store/hooks'
import { selectFavoriteKeys } from '../../../src/store/slices/favoritesSlice'
import { fetchHymnPage, filterChanged, listOpened, pageChanged } from '../../../src/store/slices/hymnListSlice'

const FILTERS: { value: ListFilter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'favs', label: 'Favoritos' },
  { value: 'recent', label: 'Recentes' },
]
const EMPTY: Record<ListFilter, { title: string; text: string }> = {
  all: { title: 'Sem cânticos', text: 'Este hinário não tem cânticos.' },
  favs: { title: 'Ainda não tem favoritos', text: 'Toque no coração de um cântico para o guardar aqui.' },
  recent: { title: 'Ainda não abriu cânticos', text: 'Os cânticos que abrir aparecem aqui.' },
}

export default function HymnalListScreen() {
  const { book: rawBook } = useLocalSearchParams<{ book: string }>()
  const book = isBookKey(rawBook) ? rawBook : null
  const router = useRouter()
  const dispatch = useAppDispatch()
  const c = useColors()
  const { filter, page, data, status, error } = useAppSelector((s) => s.hymnList)
  const favoriteKeys = useAppSelector(selectFavoriteKeys)

  // start from the first page of "all" whenever another hymnal is opened
  useEffect(() => { dispatch(listOpened()) }, [dispatch, book])

  const load = useCallback(() => {
    if (book) dispatch(fetchHymnPage({ book, filter, page }))
  }, [dispatch, book, filter, page])
  // reload when the filter, page or favourites change, and again when the screen regains focus
  useEffect(() => { load() }, [load, favoriteKeys])
  useFocusEffect(useCallback(() => { load() }, [load]))

  if (!book) {
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <AppHeader title="Hinário" back />
        <EmptyState icon="help-circle-outline" title="Hinário não encontrado" />
      </View>
    )
  }
  const info = bookInfo(book)

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader
        title={info.short} back
        right={<HeaderIcon name="search" label="Pesquisar neste hinário" onPress={() => router.push({ pathname: '/search', params: { book } })} />}
      />
      <View style={s.filters}>
        <FilterChips options={FILTERS} value={filter} onChange={(f) => dispatch(filterChanged(f))} />
      </View>

      {status === 'error' ? (
        <ErrorState message={error ?? undefined} onRetry={load} />
      ) : !data ? (
        <LoadingState />
      ) : data.items.length === 0 ? (
        <EmptyState icon={filter === 'favs' ? 'heart-outline' : 'musical-notes-outline'} title={EMPTY[filter].title} text={EMPTY[filter].text} />
      ) : (
        <>
          <FlatList
            style={{ flex: 1, opacity: status === 'loading' ? 0.6 : 1 }}
            data={data.items}
            keyExtractor={(h) => h.id}
            renderItem={({ item }) => <HymnListItem hymn={item} onPress={() => openHymn(router, item.book, item.id)} />}
          />
          <ListPager from={data.from} to={data.to} total={data.total} page={data.page} pages={data.pages} onPage={(p) => dispatch(pageChanged(p))} />
        </>
      )}
    </View>
  )
}

const s = StyleSheet.create({ filters: { paddingVertical: 10 } })
