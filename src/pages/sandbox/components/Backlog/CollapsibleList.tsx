import styles from './Backlog.module.css'
import { RiArrowRightSLine } from '@remixicon/react'
import BacklogTable from './BacklogTable'
import type { BacklogItem, ItemChanges, RowAction, YearField } from './types'

interface CollapsibleListProps {
  title: string
  // Items that match the current tag filter.
  items: BacklogItem[]
  // All items in this list, filtered or not.
  total: number
  yearField: YearField
  statusAction: RowAction
  removeAction: RowAction
  // Shown when the tag filter hides every item.
  emptyMessage: string
  onUpdate: (id: string, changes: ItemChanges) => void
}

// A collapsed list under the backlog, used for the archive and deleted items.
export default function CollapsibleList({
  title,
  items,
  total,
  yearField,
  statusAction,
  removeAction,
  emptyMessage,
  onUpdate,
}: CollapsibleListProps) {
  if (total === 0) return null

  return (
    <details className={styles.collapsible}>
      <summary className={styles.collapsibleSummary}>
        <RiArrowRightSLine size={16} aria-hidden className={styles.collapsibleChevron} />
        {title}
        <span className={styles.collapsibleCount}>
          {items.length === total ? total : `${items.length} of ${total}`}
        </span>
      </summary>
      {items.length === 0 ? (
        <p className={styles.empty}>{emptyMessage}</p>
      ) : (
        <BacklogTable
          items={items}
          yearField={yearField}
          statusAction={statusAction}
          removeAction={removeAction}
          onUpdate={onUpdate}
        />
      )}
    </details>
  )
}
