import type { Dog } from '../types/dog'
import styles from './ThumbnailCard.module.css'

interface ThumbnailCardProps {
  dog: Dog
  isSelected: boolean
  onSelect: (dog: Dog) => void
}

export function ThumbnailCard({ dog, isSelected, onSelect }: ThumbnailCardProps) {
  return (
    <button
      type="button"
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={() => onSelect(dog)}
      aria-label={`Show ${dog.breed} as main image`}
      aria-pressed={isSelected}
    >
      <img
        src={dog.url}
        alt={dog.breed}
        className={styles.image}
        width={160}
        height={160}
        loading="lazy"
      />
      <span className={styles.label}>{dog.breed}</span>
    </button>
  )
}
