import type { Dog } from '../types/dog'
import { FavoriteItem } from './FavoriteItem'
import styles from './FavoritesList.module.css'

interface FavoritesListProps {
  favorites: Dog[]
  onSelect: (dog: Dog) => void
  onRemove: (url: string) => void
  mobileOpen: boolean
  onToggleMobile: () => void
}

export function FavoritesList({
  favorites,
  onSelect,
  onRemove,
  mobileOpen,
  onToggleMobile,
}: FavoritesListProps) {
  return (
    <>
      <button
        type="button"
        className={styles.mobileToggle}
        onClick={onToggleMobile}
        aria-expanded={mobileOpen}
        aria-controls="favorites-panel"
      >
        Favorites ({favorites.length})
      </button>
      <aside
        id="favorites-panel"
        className={`${styles.aside} ${mobileOpen ? styles.asideOpen : ''}`}
        aria-label="Favorites"
      >
        <section className={styles.section}>
          <h2 className={styles.heading}>Favorites</h2>
          {favorites.length === 0 ? (
            <p className={styles.empty}>No favorites yet. Add the main dog image.</p>
          ) : (
            <ul className={styles.list}>
              {favorites.map((dog) => (
                <FavoriteItem key={dog.url} dog={dog} onSelect={onSelect} onRemove={onRemove} />
              ))}
            </ul>
          )}
        </section>
      </aside>
    </>
  )
}
