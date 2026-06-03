import type { Dog } from '../types/dog'
import { ThumbnailCard } from './ThumbnailCard'
import styles from './ThumbnailGrid.module.css'

interface ThumbnailGridProps {
  thumbnails: Dog[]
  selectedUrl: string | null
  onSelect: (dog: Dog) => void
}

export function ThumbnailGrid({ thumbnails, selectedUrl, onSelect }: ThumbnailGridProps) {
  return (
    <section className={styles.section} aria-label="Dog thumbnails">
      <h2 className={styles.heading}>More dogs</h2>
      <div className={styles.grid} role="list">
        {thumbnails.map((dog) => (
          <div key={dog.url} role="listitem">
            <ThumbnailCard dog={dog} isSelected={selectedUrl === dog.url} onSelect={onSelect} />
          </div>
        ))}
      </div>
    </section>
  )
}
