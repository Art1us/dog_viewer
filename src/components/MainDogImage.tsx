import type { Dog } from '../types/dog'
import styles from './MainDogImage.module.css'

interface MainDogImageProps {
  dog: Dog | null
  loading: boolean
  isFavorite: boolean
  onAddFavorite: () => void
}

export function MainDogImage({ dog, loading, isFavorite, onAddFavorite }: MainDogImageProps) {
  if (loading) {
    return (
      <div className={styles.loading} role="status" aria-live="polite">
        <div className={styles.spinner} aria-hidden="true" />
        <p>Loading dogs...</p>
      </div>
    )
  }

  if (!dog) {
    return null
  }

  return (
    <section className={styles.section} aria-label="Main dog image">
      <div className={styles.imageWrap}>
        <img
          src={dog.url}
          alt={dog.breed}
          className={styles.image}
          width={800}
          height={500}
          loading="eager"
        />
      </div>
      <div className={styles.meta}>
        <h2 className={styles.breed}>{dog.breed}</h2>
        <button
          type="button"
          className={styles.favoriteButton}
          onClick={onAddFavorite}
          disabled={isFavorite}
          aria-label={
            isFavorite ? `${dog.breed} is already in favorites` : `Add ${dog.breed} to favorites`
          }
        >
          {isFavorite ? 'In favorites' : 'Add to favorites'}
        </button>
      </div>
    </section>
  )
}
