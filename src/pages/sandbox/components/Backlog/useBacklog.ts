import { useEffect, useState } from 'react'
import type { BacklogItem, ItemChanges } from './types'
import { todayISO } from './utils'

// Items saved before backlogs were shared stored `medium` as `platform`.
type StoredItem = BacklogItem & { platform?: string }

function load(storageKey: string): BacklogItem[] {
  try {
    const raw = localStorage.getItem(storageKey)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return (parsed as StoredItem[]).map(({ platform, ...item }) => ({
      ...item,
      medium: item.medium ?? platform ?? '',
    }))
  } catch {
    return []
  }
}

// Keeps the backlog in localStorage so it survives reloads.
export function useBacklog(storageKey: string) {
  const [items, setItems] = useState<BacklogItem[]>(() => load(storageKey))

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items))
    } catch {
      // Storage can be full or blocked; the list still works for this session.
    }
  }, [items, storageKey])

  const addItem = (item: Omit<BacklogItem, 'id'>) => {
    setItems((prev) => [...prev, { ...item, id: crypto.randomUUID() }])
  }

  const updateItem = (id: string, changes: ItemChanges) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...changes } : item)))
  }

  const completeItem = (id: string) => updateItem(id, { completedOn: todayISO() })

  // Moves a completed item back into the backlog.
  const restoreItem = (id: string) => updateItem(id, { completedOn: undefined })

  // Moves an item to the Deleted list.
  const deleteItem = (id: string) => updateItem(id, { deletedOn: todayISO() })

  // Moves a deleted item back to where it was: the backlog or the archive.
  const undeleteItem = (id: string) => updateItem(id, { deletedOn: undefined })

  // Deletes an item for good.
  const purgeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return { items, addItem, updateItem, completeItem, restoreItem, deleteItem, undeleteItem, purgeItem }
}
