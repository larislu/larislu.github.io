import { createContext, useContext } from 'react'
import type { BacklogItem } from './types'
import { compareText } from './utils'

// Every medium in use, once each (ignoring case), sorted.
export function uniqueMedia(items: BacklogItem[]): string[] {
  const byKey = new Map<string, string>()
  for (const { medium } of items) {
    const key = medium.trim().toLocaleLowerCase()
    if (key && !byKey.has(key)) byKey.set(key, medium.trim())
  }
  return [...byKey.values()].sort(compareText)
}

// Autocomplete suggestions for medium inputs, provided by <Backlog>.
export const MediumOptionsContext = createContext<string[]>([])

export function useMediumOptions(): string[] {
  return useContext(MediumOptionsContext)
}
