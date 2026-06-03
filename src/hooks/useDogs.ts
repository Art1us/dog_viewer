import { useCallback, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchRandomDogs } from '../api/dogApi'
import type { Dog } from '../types/dog'

const TOTAL_DOGS = 11

export function useDogs() {
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null)

  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['dogs'],
    queryFn: ({ signal }) => fetchRandomDogs(TOTAL_DOGS, signal),
    staleTime: Infinity,
  })

  const mainDog = selectedDog ?? data[0] ?? null
  const thumbnails = data.slice(1)

  const setMainDog = useCallback((dog: Dog) => {
    setSelectedDog(dog)
  }, [])

  return {
    mainDog,
    thumbnails,
    loading: isLoading,
    error: error instanceof Error ? error.message : error ? 'Failed to load dogs' : null,
    setMainDog,
  }
}
