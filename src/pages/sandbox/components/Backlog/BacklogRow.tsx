import styles from './Backlog.module.css'
import type { ReactNode } from 'react'
import { RiPencilLine } from '@remixicon/react'
import CellEditor from './CellEditor'
import NotesToggle from './NotesToggle'
import TagList from './TagList'
import { itemYear } from './utils'
import type { BacklogItem, EditField, ItemChanges, RowAction, YearField } from './types'

interface BacklogRowProps {
  item: BacklogItem
  yearField: YearField
  statusAction: RowAction
  removeAction: RowAction
  // The cell being edited on its own, if any.
  editingField: EditField | null
  notesOpen: boolean
  onToggleNotes: () => void
  onEditField: (field: EditField) => void
  onEditRow: () => void
  onSaveField: (changes: ItemChanges) => void
  onCancelEdit: () => void
}

function ActionButton({ action, item }: { action: RowAction; item: BacklogItem }) {
  const Icon = action.icon
  return (
    <button
      type="button"
      className={styles.iconButton}
      onClick={() => action.onClick(item.id)}
      aria-label={action.label(item)}
      title={action.title}
    >
      <Icon size={16} aria-hidden />
    </button>
  )
}

export default function BacklogRow({
  item,
  yearField,
  statusAction,
  removeAction,
  editingField,
  notesOpen,
  onToggleNotes,
  onEditField,
  onEditRow,
  onSaveField,
  onCancelEdit,
}: BacklogRowProps) {
  // Shows the value, or an input when that cell is being edited.
  const cell = (field: EditField, className: string, content: ReactNode) =>
    field === editingField ? (
      <td className={styles.editingCell}>
        <CellEditor item={item} field={field} onSave={onSaveField} onCancel={onCancelEdit} />
      </td>
    ) : (
      <td className={`${className} ${styles.editableCell}`} onDoubleClick={() => onEditField(field)}>
        {content}
      </td>
    )

  return (
    <tr>
      <td className={styles.toggleCell}>
        <NotesToggle item={item} open={notesOpen} onToggle={onToggleNotes} />
      </td>
      {cell('name', styles.name, item.name)}
      {cell('medium', '', item.medium)}
      {cell(yearField, styles.year, itemYear(item, yearField))}
      {cell('tags', '', <TagList tags={item.tags} />)}
      <td className={styles.actions}>
        <div className={styles.actionButtons}>
          <ActionButton action={statusAction} item={item} />
          <button
            type="button"
            className={styles.iconButton}
            onClick={onEditRow}
            aria-label={`Edit ${item.name}`}
            title="Edit"
          >
            <RiPencilLine size={16} aria-hidden />
          </button>
          <ActionButton action={removeAction} item={item} />
        </div>
      </td>
    </tr>
  )
}
