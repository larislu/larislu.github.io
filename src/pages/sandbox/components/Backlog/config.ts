import { createContext, useContext } from 'react'

// What differs between backlogs, e.g. games vs books.
export interface BacklogConfig {
  title: string
  // localStorage key; must be unique per backlog.
  storageKey: string
  // Label for the column stored as `medium`, e.g. "Platform" or "Format".
  mediumLabel: string
  mediumPlaceholder: string
  tagsPlaceholder: string
  noun: { one: string; many: string }
}

export const BacklogConfigContext = createContext<BacklogConfig | null>(null)

export function useBacklogConfig(): BacklogConfig {
  const config = useContext(BacklogConfigContext)
  if (!config) throw new Error('useBacklogConfig must be used inside <Backlog>')
  return config
}