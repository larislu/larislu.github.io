import styles from './Backlog.module.css'
import { Fragment, useState } from 'react'
import { RiArrowDownSLine, RiArrowUpSLine } from '@remixicon/react'
import BacklogRow from './BacklogRow'
import EditRow from './EditRow'
import NotesRow from './NotesRow'
import { useBacklogConfig } from './config'
import { useNotesPanels } from './useNotesPanels'
import type {
  BacklogItem,
  EditField,
  ItemChanges,
  SortKey,
  SortState,
  RowAction,
  YearField,
} from './types'

interface BacklogTableProps {
  items: BacklogItem[]
  yearField: YearField
  statusAction: RowAction
  removeAction: RowAction
  // Leave out to show plain, unsortable headers.
  sort?: SortState | null
  onSort?: (key: SortKey) => void
  onUpdate: (id: string, changes: ItemChanges) => void
}

// The table for the backlog, the archive and deleted items.
export default function BacklogTable({
  items,
  yearField,
  statusAction,
  removeAction,
  sort,
  onSort,
  onUpdate,
}: BacklogTableProps) {
  const { mediumLabel } = useBacklogConfig()
  const columns: { key: 'name' | 'medium' | YearField; label: string }[] = [
    { key: 'name', label: 'Name' },
    { key: 'medium', label: mediumLabel },
    { key: yearField, label: yearField === 'yearAdded' ? 'Added' : 'Completed' },
  ]
  // 'row' edits every field at once; a field name edits just that cell.
  const [editing, setEditing] = useState<{ id: string; field: EditField | 'row' } | null>(null)
  const notes = useNotesPanels()

  const save = (id: string, changes: ItemChanges) => {
    onUpdate(id, changes)
    setEditing(null)
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        {/* Fixed widths keep columns from resizing when a row switches to edit mode. */}
        <colgroup>
          <col className={styles.colToggle} />
          <col />
          <col className={styles.colMedium} />
          <col className={styles.colYear} />
          <col className={styles.colTags} />
          <col className={styles.colActions} />
        </colgroup>
        <thead>
          <tr>
            <th>
              <span className={styles.visuallyHidden}>Notes</span>
            </th>
            {columns.map(({ key, label }) => {
              if (!onSort || key === 'completedYear') return <th key={key}>{label}</th>
              const active = sort?.key === key
              const Arrow = sort?.direction === 'desc' ? RiArrowDownSLine : RiArrowUpSLine
              return (
                <th
                  key={key}
                  aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  <button type="button" className={styles.sortButton} onClick={() => onSort(key)}>
                    {label}
                    <Arrow
                      size={16}
                      aria-hidden
                      className={active ? styles.sortIcon : styles.sortIconHidden}
                    />
                  </button>
                </th>
              )
            })}
            <th>Tags</th>
            <th>
              <span className={styles.visuallyHidden}>Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const notesOpen = notes.isOpen(item.id)
            const notesClosing = notes.isClosing(item.id)
            const editingThis = item.id === editing?.id ? editing.field : null
            return (
              <Fragment key={item.id}>
                {editingThis === 'row' ? (
                  <EditRow
                    item={item}
                    yearField={yearField}
                    notesOpen={notesOpen}
                    onToggleNotes={() => notes.toggle(item.id)}
                    onSave={(changes) => save(item.id, changes)}
                    onCancel={() => setEditing(null)}
                  />
                ) : (
                  <BacklogRow
                    item={item}
                    yearField={yearField}
                    statusAction={statusAction}
                    removeAction={removeAction}
                    editingField={editingThis}
                    notesOpen={notesOpen}
                    onToggleNotes={() => notes.toggle(item.id)}
                    onEditField={(field) => setEditing({ id: item.id, field })}
                    onEditRow={() => setEditing({ id: item.id, field: 'row' })}
                    onSaveField={(changes) => save(item.id, changes)}
                    onCancelEdit={() => setEditing(null)}
                  />
                )}
                {(notesOpen || notesClosing) && (
                  <NotesRow
                    item={item}
                    columnCount={columns.length + 3}
                    closing={notesClosing}
                    onClosed={() => notes.finishClosing(item.id)}
                    onChange={(text) => onUpdate(item.id, { notes: text })}
                  />
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
