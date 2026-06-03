import { useCallback, useState } from 'react'
import { FavoritesList } from './components/FavoritesList'
import { MainDogImage } from './components/MainDogImage'
import { ThumbnailGrid } from './components/ThumbnailGrid'
import { useDogs } from './hooks/useDogs'
import { useFavorites } from './hooks/useFavorites'
import type { Dog } from './types/dog'
import styles from './App.module.css'

function App() {
  const { mainDog, thumbnails, loading, error, setMainDog } = useDogs()
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites()
  const [mobileFavoritesOpen, setMobileFavoritesOpen] = useState(false)

  const handleSelectDog = useCallback(
    (dog: Dog) => {
      setMainDog(dog)
    },
    [setMainDog],
  )

  const handleAddFavorite = useCallback(() => {
    if (mainDog) {
      addFavorite(mainDog)
    }
  }, [mainDog, addFavorite])

  const handleToggleMobileFavorites = useCallback(() => {
    setMobileFavoritesOpen((open) => !open)
  }, [])

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Dog Viewer</h1>
      </header>
      <div className={styles.layout}>
        <main className={styles.main} aria-busy={loading} aria-live="polite">
          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : (
            <>
              <MainDogImage
                dog={mainDog}
                loading={loading}
                isFavorite={mainDog ? isFavorite(mainDog.url) : false}
                onAddFavorite={handleAddFavorite}
              />
              {!loading && thumbnails.length > 0 && (
                <ThumbnailGrid
                  thumbnails={thumbnails}
                  selectedUrl={mainDog?.url ?? null}
                  onSelect={handleSelectDog}
                />
              )}
            </>
          )}
        </main>
        <FavoritesList
          favorites={favorites}
          onSelect={handleSelectDog}
          onRemove={removeFavorite}
          mobileOpen={mobileFavoritesOpen}
          onToggleMobile={handleToggleMobileFavorites}
        />
      </div>
    </div>
  )
}

export default App
