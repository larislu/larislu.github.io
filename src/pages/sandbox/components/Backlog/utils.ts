import type { KeyboardEvent } from 'react'
import type { BacklogItem, EditField, ItemChanges, YearField } from './types'

// Trims the text and uppercases its first letter: " switch" → "Switch".
// The rest is left as typed, so "pS5" becomes "PS5".
export function capitalizeFirst(text: string): string {
  const trimmed = text.trim()
  return trimmed.charAt(0).toLocaleUpperCase() + trimmed.slice(1)
}

// Splits "rpg, Co-op ,rpg" into ["rpg", "co-op"].
export function parseTags(input: string): string[] {
  const tags = input
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
  return [...new Set(tags)]
}

// Compares text ignoring case and accents, for sorting.
export function compareText(a: string, b: string): number {
  return a.localeCompare(b, undefined, { sensitivity: 'base' })
}

// True if the item has every one of the tags.
export function hasAllTags(item: BacklogItem, tags: string[]): boolean {
  return tags.every((t) => item.tags.includes(t))
}

// Today's local date as YYYY-MM-DD.
export function todayISO(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Reads a typed year, or returns null if it isn't a whole number.
export function parseYear(text: string): number | null {
  const year = Number(text)
  return text.trim() !== '' && Number.isInteger(year) ? year : null
}

// Attributes for every year input.
export const yearInputProps = { type: 'number', min: 1970, max: 9999 } as const

export function isYearField(field: EditField): field is YearField {
  return field === 'yearAdded' || field === 'completedYear'
}

// Accessible labels for each editable field.
export function fieldLabels(mediumLabel: string): Record<EditField, string> {
  return {
    name: 'Name',
    medium: mediumLabel,
    yearAdded: 'Year added',
    completedYear: 'Year completed',
    tags: 'Tags, separated by commas',
  }
}

// The year a table shows for the item.
export function itemYear(item: BacklogItem, field: YearField): number {
  return field === 'yearAdded' ? item.yearAdded : Number(item.completedOn?.slice(0, 4))
}

// Changes that set the item's year. A completed date keeps its month and day.
export function yearChanges(item: BacklogItem, field: YearField, year: number): ItemChanges {
  if (field === 'yearAdded') return { yearAdded: year }
  return { completedOn: `${year}-${item.completedOn?.slice(5) ?? '01-01'}` }
}

// The text an editor starts with for the field.
export function initialDraft(item: BacklogItem, field: EditField): string {
  if (isYearField(field)) return String(itemYear(item, field))
  if (field === 'tags') return item.tags.join(', ')
  return item[field]
}

// Turns the typed text into changes for the item, or null if it isn't valid.
export function parseDraft(item: BacklogItem, field: EditField, draft: string): ItemChanges | null {
  if (isYearField(field)) {
    const year = parseYear(draft)
    return year === null ? null : yearChanges(item, field, year)
  }
  switch (field) {
    case 'name':
      return draft.trim() ? { name: capitalizeFirst(draft) } : null
    case 'medium':
      return { medium: capitalizeFirst(draft) }
    case 'tags':
      return { tags: parseTags(draft) }
  }
}

// Runs onEnter for Enter and onEscape for Escape. Call it from a keydown handler.
export function handleEnterEscape(e: KeyboardEvent, onEnter: () => void, onEscape: () => void) {
  if (e.key === 'Enter') {
    e.preventDefault()
    onEnter()
  } else if (e.key === 'Escape') {
    e.preventDefault()
    onEscape()
  }
}
