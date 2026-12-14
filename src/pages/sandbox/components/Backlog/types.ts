import type { RemixiconComponentType } from '@remixicon/react'

export interface BacklogItem {
  id: string
  name: string
  medium: string
  yearAdded: number
  tags: string[]
  notes?: string
  // Local date (YYYY-MM-DD) it was marked complete. Absent while still in the backlog.
  completedOn?: string
  // Local date (YYYY-MM-DD) it was deleted. Deleted items show only in the Deleted list.
  deletedOn?: string
}

export type ItemChanges = Partial<Omit<BacklogItem, 'id'>>

// The year a table shows: when the item was added, or when it was completed.
export type YearField = 'yearAdded' | 'completedYear'

// Fields that can be edited from a table cell.
export type EditField = 'name' | 'medium' | YearField | 'tags'

// A row button, e.g. the one that moves an item between the backlog and the archive.
export interface RowAction {
  icon: RemixiconComponentType
  title: string
  label: (item: BacklogItem) => string
  onClick: (id: string) => void
}

export type SortKey = 'name' | 'medium' | 'yearAdded'
export type SortDirection = 'asc' | 'desc'

export interface SortState {
  key: SortKey
  direction: SortDirection
}
