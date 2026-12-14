import { useState } from 'react'

// Returns a copy of the set with the id added or removed.
function toggled(set: Set<string>, id: string, include: boolean): Set<string> {
  const next = new Set(set)
  if (include) next.add(id)
  else next.delete(id)
  return next
}

// Tracks which rows have their notes panel open, and which panels are
// playing their close animation.
export function useNotesPanels() {
  const [open, setOpen] = useState<Set<string>>(new Set())
  // Removed when the close animation ends.
  const [closing, setClosing] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    const isClosing = open.has(id)
    setOpen((prev) => toggled(prev, id, !isClosing))
    setClosing((prev) => toggled(prev, id, isClosing))
  }

  const finishClosing = (id: string) => {
    setClosing((prev) => toggled(prev, id, false))
  }

  return {
    isOpen: (id: string) => open.has(id),
    isClosing: (id: string) => closing.has(id),
    toggle,
    finishClosing,
  }
}
