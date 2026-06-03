import type { Dog } from '../types/dog'
import styles from './FavoriteItem.module.css'

interface FavoriteItemProps {
  dog: Dog
  onSelect: (dog: Dog) => void
  onRemove: (url: string) => void
}

export function FavoriteItem({ dog, onSelect, onRemove }: FavoriteItemProps) {
  return (
    <li className={styles.item}>
      <button
        type="button"
        className={styles.selectButton}
        onClick={() => onSelect(dog)}
        aria-label={`Show ${dog.breed} as main image`}
      >
        <img
          src={dog.url}
          alt=""
          className={styles.thumb}
          width={56}
          height={56}
          loading="lazy"
          aria-hidden="true"
        />
        <span className={styles.breed}>{dog.breed}</span>
      </button>
      <button
        type="button"
        className={styles.removeButton}
        onClick={() => onRemove(dog.url)}
        aria-label={`Remove ${dog.breed} from favorites`}
      >
        Remove
      </button>
    </li>
  )
}
