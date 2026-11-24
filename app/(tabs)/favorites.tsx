import React, { useCallback, useEffect } from 'react'
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useFocusEffect, useRouter } from 'expo-router'
import AppHeader, { HeaderIcon } from '../../src/ui/AppHeader'
import FavoriteButton from '../../src/ui/FavoriteButton'
import { EmptyState, ErrorState, LoadingState } from '../../src/ui/StateView'
import { BOOKS } from '../../src/data/books'
import { openHymn } from '../../src/ui/nav'
import { useColors } from '../../src/hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../../src/store/hooks'
import { clearAllFavorites, fetchFavoriteItems, selectFavoriteKeys } from '../../src/store/slices/favoritesSlice'

export default function FavoritesScreen() {
  const c = useColors()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { items, itemsStatus, itemsError } = useAppSelector((s) => s.favorites)
  const favoriteKeys = useAppSelector(selectFavoriteKeys)
  const load = useCallback(() => { dispatch(fetchFavoriteItems()) }, [dispatch])
  // reload when favourites change, and again when the screen regains focus
  useEffect(() => { load() }, [load, favoriteKeys])
  useFocusEffect(useCallback(() => { load() }, [load]))
  const clearFavorites = () => dispatch(clearAllFavorites())

  const confirmClear = () => {
    if (!items?.length) return
    if (Platform.OS === 'web') { clearFavorites(); return }
    Alert.alert('Remover todos os favoritos?', 'Os cânticos não são apagados, só deixam de estar nos favoritos.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover todos', style: 'destructive', onPress: clearFavorites },
    ])
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader title="Favoritos" right={items?.length ? <HeaderIcon name="trash-outline" label="Remover todos os favoritos" onPress={confirmClear} /> : undefined} />
      {itemsStatus === 'error' ? (
        <ErrorState message={itemsError ?? undefined} onRetry={load} />
      ) : !items ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <EmptyState icon="heart-outline" title="Ainda não tem favoritos" text="Toque no coração de um cântico para o guardar aqui. Ficam guardados no telemóvel." />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(h) => `${h.book}:${h.id}`}
          renderItem={({ item }) => (
            <Pressable onPress={() => openHymn(router, item.book, item.id)} accessibilityRole="button" accessibilityLabel={`Abrir ${item.title}`} android_ripple={{ color: c.tint }} style={[s.row, { borderBottomColor: c.border }]}>
              <FavoriteButton book={item.book} id={item.id} size={26} />
              <View style={{ flex: 1 }}>
                <Text numberOfLines={2} style={[s.title, { color: c.text }]}>{item.id === '§' ? '' : `${item.id}. `}{item.title}</Text>
                <Text style={[s.book, { color: c.accent }]}>{BOOKS[item.book].short}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={c.muted} />
            </Pressable>
          )}
        />
      )}
    </View>
  )
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  title: { fontSize: 17, fontWeight: '600', lineHeight: 22 },
  book: { fontSize: 14, marginTop: 2, fontStyle: 'italic' },
})
