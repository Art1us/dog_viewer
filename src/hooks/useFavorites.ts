import { useCallback, useState } from 'react'
import type { Dog } from '../types/dog'

export function useFavorites() {
  const [favorites, setFavorites] = useState<Dog[]>([])

  const addFavorite = useCallback((dog: Dog) => {
    setFavorites((current) => {
      if (current.some((item) => item.url === dog.url)) {
        return current
      }
      return [...current, dog]
    })
  }, [])

  const removeFavorite = useCallback((url: string) => {
    setFavorites((current) => current.filter((item) => item.url !== url))
  }, [])

  const isFavorite = useCallback(
    (url: string) => favorites.some((item) => item.url === url),
    [favorites],
  )

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  }
}
