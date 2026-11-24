import React from 'react'
import { Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useColors } from '../hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectIsFavorite, toggleFavorite } from '../store/slices/favoritesSlice'
import type { BookKey } from '../domain/types'

interface Props {
  book: BookKey
  id: string
  size?: number
  /** colour when not a favourite (defaults to the theme's primary colour) */
  idleColor?: string
}

export default function FavoriteButton({ book, id, size = 24, idleColor }: Props) {
  const colors = useColors()
  const dispatch = useAppDispatch()
  const on = useAppSelector((s) => selectIsFavorite(s, book, id))
  return (
    <Pressable
      onPress={() => dispatch(toggleFavorite(book, id))}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={on ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      accessibilityState={{ selected: on }}
      style={{ padding: 6 }}
    >
      <Ionicons name={on ? 'heart' : 'heart-outline'} size={size} color={on ? colors.heart : idleColor ?? colors.primary} />
    </Pressable>
  )
}
