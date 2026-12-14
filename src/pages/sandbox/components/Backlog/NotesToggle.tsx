import styles from './Backlog.module.css'
import { RiArrowRightDoubleLine, RiArrowRightSLine } from '@remixicon/react'
import type { BacklogItem } from './types'

interface NotesToggleProps {
  item: BacklogItem
  open: boolean
  onToggle: () => void
}

export default function NotesToggle({ item, open, onToggle }: NotesToggleProps) {
  const hasNotes = Boolean(item.notes?.trim())
  // A double arrow marks rows that have notes.
  const Arrow = hasNotes ? RiArrowRightDoubleLine : RiArrowRightSLine
  return (
    <button
      type="button"
      className={styles.iconButton}
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`notes-${item.id}`}
      aria-label={`Notes for ${item.name}${hasNotes ? '' : ' (empty)'}`}
      title={open ? 'Hide notes' : 'Show notes'}
    >
      <Arrow size={16} aria-hidden className={open ? styles.chevronOpen : styles.chevron} />
    </button>
  )
}
