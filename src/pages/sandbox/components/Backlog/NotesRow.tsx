import styles from './Backlog.module.css'
import type { BacklogItem } from './types'

interface NotesRowProps {
  item: BacklogItem
  columnCount: number
  closing: boolean
  onClosed: () => void
  onChange: (notes: string) => void
}

export default function NotesRow({ item, columnCount, closing, onClosed, onChange }: NotesRowProps) {
  const inputId = `notes-input-${item.id}`
  return (
    <tr id={`notes-${item.id}`} className={styles.notesRow}>
      <td colSpan={columnCount}>
        {/* Two wrappers so the panel can animate from zero height. */}
        <div
          className={`${styles.notesPanel} ${closing ? styles.notesPanelClosing : ''}`}
          onAnimationEnd={(e) => {
            if (closing && e.target === e.currentTarget) onClosed()
          }}
          // React 18 has no `inert` prop; an empty string sets the attribute.
          {...(closing ? { inert: '' } : {})}
        >
          <div className={styles.notesPanelInner}>
            {/* The archive's year column shows completion, so the added year goes here. */}
            {item.completedOn && (
              <p className={styles.notesMeta}>Added to backlog in {item.yearAdded}</p>
            )}
            <label htmlFor={inputId} className={styles.visuallyHidden}>
              Notes for {item.name}
            </label>
            <textarea
              id={inputId}
              className={styles.notesInput}
              value={item.notes ?? ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Notes…"
              rows={3}
            />
          </div>
        </div>
      </td>
    </tr>
  )
}
