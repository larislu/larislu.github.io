import styles from './Backlog.module.css'
import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useBacklogConfig } from './config'
import MediumInput from './MediumInput'
import {
  handleEnterEscape,
  fieldLabels,
  initialDraft,
  isYearField,
  parseDraft,
  yearInputProps,
} from './utils'
import type { BacklogItem, EditField, ItemChanges } from './types'

interface CellEditorProps {
  item: BacklogItem
  field: EditField
  onSave: (changes: ItemChanges) => void
  onCancel: () => void
}

// An input for editing a single cell. Enter or leaving the field saves; Escape cancels.
export default function CellEditor({ item, field, onSave, onCancel }: CellEditorProps) {
  const { mediumLabel, tagsPlaceholder } = useBacklogConfig()
  const [draft, setDraft] = useState(() => initialDraft(item, field))
  // Stops the blur that follows Enter or Escape from saving a second time.
  const done = useRef(false)
  const changes = parseDraft(item, field, draft)

  const finish = (save: boolean) => {
    if (done.current) return
    done.current = true
    if (save && changes) onSave(changes)
    else onCancel()
  }

  const isYear = isYearField(field)
  const sharedProps = {
    onKeyDown: (e: KeyboardEvent) =>
      handleEnterEscape(
        e,
        () => changes && finish(true),
        () => finish(false),
      ),
    onBlur: () => finish(true),
    'aria-label': fieldLabels(mediumLabel)[field],
    'aria-invalid': changes === null,
    autoFocus: true,
  }

  if (field === 'medium') {
    return (
      <MediumInput
        {...sharedProps}
        className={styles.cellInput}
        value={draft}
        onValueChange={setDraft}
      />
    )
  }

  return (
    <input
      {...sharedProps}
      {...(isYear ? yearInputProps : {})}
      className={`${styles.cellInput} ${isYear ? styles.yearInput : ''}`}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      placeholder={field === 'tags' ? tagsPlaceholder : undefined}
    />
  )
}
