import styles from './Backlog.module.css'
import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { RiCheckLine, RiCloseLine } from '@remixicon/react'
import NotesToggle from './NotesToggle'
import { useBacklogConfig } from './config'
import MediumInput from './MediumInput'
import {
  handleEnterEscape,
  fieldLabels,
  initialDraft,
  parseDraft,
  yearInputProps,
} from './utils'
import type { BacklogItem, EditField, ItemChanges, YearField } from './types'

interface EditRowProps {
  item: BacklogItem
  yearField: YearField
  notesOpen: boolean
  onToggleNotes: () => void
  onSave: (changes: ItemChanges) => void
  onCancel: () => void
}

export default function EditRow({
  item,
  yearField,
  notesOpen,
  onToggleNotes,
  onSave,
  onCancel,
}: EditRowProps) {
  const { mediumLabel, tagsPlaceholder } = useBacklogConfig()
  const labels = fieldLabels(mediumLabel)
  const fields: EditField[] = ['name', 'medium', yearField, 'tags']
  const [drafts, setDrafts] = useState(
    () => Object.fromEntries(fields.map((f) => [f, initialDraft(item, f)])) as Record<EditField, string>,
  )

  const parsed = fields.map((f) => parseDraft(item, f, drafts[f]))
  const valid = parsed.every((changes) => changes !== null)

  const setDraft = (field: EditField) => (value: string) =>
    setDrafts((prev) => ({ ...prev, [field]: value }))

  const save = () => {
    if (valid) onSave(Object.assign({}, ...parsed))
  }

  // Enter saves and Escape cancels from any field in the row.
  const handleKeyDown = (e: KeyboardEvent) => handleEnterEscape(e, save, onCancel)

  return (
    <tr className={styles.editRow} onKeyDown={handleKeyDown}>
      <td className={styles.toggleCell}>
        <NotesToggle item={item} open={notesOpen} onToggle={onToggleNotes} />
      </td>
      <td>
        <input
          className={styles.cellInput}
          value={drafts.name}
          onChange={(e) => setDraft('name')(e.target.value)}
          aria-label={labels.name}
          aria-invalid={parsed[0] === null}
          autoFocus
        />
      </td>
      <td>
        <MediumInput
          className={styles.cellInput}
          value={drafts.medium}
          onValueChange={setDraft('medium')}
          aria-label={labels.medium}
        />
      </td>
      <td>
        <input
          {...yearInputProps}
          className={`${styles.cellInput} ${styles.yearInput}`}
          value={drafts[yearField]}
          onChange={(e) => setDraft(yearField)(e.target.value)}
          aria-label={labels[yearField]}
        />
      </td>
      <td>
        <input
          className={styles.cellInput}
          value={drafts.tags}
          onChange={(e) => setDraft('tags')(e.target.value)}
          aria-label={labels.tags}
          placeholder={tagsPlaceholder}
        />
      </td>
      <td className={styles.actions}>
        <div className={styles.actionButtons}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={save}
            disabled={!valid}
            aria-label={`Save ${item.name}`}
            title="Save"
          >
            <RiCheckLine size={16} aria-hidden />
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onCancel}
            aria-label="Cancel editing"
            title="Cancel"
          >
            <RiCloseLine size={16} aria-hidden />
          </button>
        </div>
      </td>
    </tr>
  )
}
