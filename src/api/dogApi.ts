import type { Dog } from '../types/dog'

const API_BASE = 'https://dog.ceo/api'

type BreedsResponse = {
  message: Record<string, string[]>
  status: string
}

type RandomImageResponse = {
  message: string
  status: string
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

export function formatBreedLabel(breedPath: string): string {
  const parts = breedPath.split('/')
  if (parts.length === 1) {
    return capitalize(parts[0])
  }
  const [parent, sub] = parts
  return `${capitalize(sub)} ${capitalize(parent)}`
}

function flattenBreedPaths(breeds: Record<string, string[]>): string[] {
  const paths: string[] = []
  for (const [breed, subBreeds] of Object.entries(breeds)) {
    if (subBreeds.length === 0) {
      paths.push(breed)
    } else {
      for (const sub of subBreeds) {
        paths.push(`${breed}/${sub}`)
      }
    }
  }
  return paths
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

async function fetchBreedPaths(signal: AbortSignal): Promise<string[]> {
  const response = await fetch(`${API_BASE}/breeds/list/all`, { signal })
  if (!response.ok) {
    throw new Error('Failed to fetch dog breeds')
  }
  const data = (await response.json()) as BreedsResponse
  return flattenBreedPaths(data.message)
}

async function fetchRandomImageForBreed(breedPath: string, signal: AbortSignal): Promise<Dog> {
  const response = await fetch(`${API_BASE}/breed/${breedPath}/images/random`, { signal })
  if (!response.ok) {
    throw new Error(`Failed to fetch image for ${breedPath}`)
  }
  const data = (await response.json()) as RandomImageResponse
  return {
    url: data.message,
    breed: formatBreedLabel(breedPath),
    breedPath,
  }
}

export async function fetchRandomDogs(count: number, signal: AbortSignal): Promise<Dog[]> {
  const breedPaths = await fetchBreedPaths(signal)
  const selected = shuffle(breedPaths).slice(0, count)
  const results = await Promise.allSettled(
    selected.map((path) => fetchRandomImageForBreed(path, signal)),
  )
  const dogs = results
    .filter((r): r is PromiseFulfilledResult<Dog> => r.status === 'fulfilled')
    .map((r) => r.value)
    .filter((dog) => dog.url.length > 0)

  if (dogs.length === 0) {
    throw new Error('No dog images could be loaded')
  }

  return dogs
}
