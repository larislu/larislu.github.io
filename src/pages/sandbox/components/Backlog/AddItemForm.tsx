import styles from './Backlog.module.css'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { RiAddLine } from '@remixicon/react'
import { useBacklogConfig } from './config'
import MediumInput from './MediumInput'
import { capitalizeFirst, fieldLabels, parseTags, parseYear, yearInputProps } from './utils'
import type { BacklogItem } from './types'

interface AddItemFormProps {
  onAdd: (item: Omit<BacklogItem, 'id'>) => void
}

const currentYear = () => new Date().getFullYear()

export default function AddItemForm({ onAdd }: AddItemFormProps) {
  const { mediumLabel, mediumPlaceholder, tagsPlaceholder } = useBacklogConfig()
  const labels = fieldLabels(mediumLabel)
  const [name, setName] = useState('')
  const [medium, setMedium] = useState('')
  const [year, setYear] = useState(String(currentYear()))
  const [tags, setTags] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const yearAdded = parseYear(year)
    if (!name.trim() || yearAdded === null) return
    onAdd({
      name: capitalizeFirst(name),
      medium: capitalizeFirst(medium),
      yearAdded,
      tags: parseTags(tags),
    })
    setName('')
    setTags('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span>{labels.name}</span>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label className={styles.field}>
        <span>{labels.medium}</span>
        <MediumInput value={medium} onValueChange={setMedium} placeholder={mediumPlaceholder} />
      </label>
      <label className={`${styles.field} ${styles.yearField}`}>
        <span>{labels.yearAdded}</span>
        <input
          {...yearInputProps}
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
      </label>
      <label className={`${styles.field} ${styles.tagsField}`}>
        <span>Tags</span>
        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder={tagsPlaceholder}
        />
      </label>
      <button type="submit" className={styles.addButton}>
        <RiAddLine size={18} aria-hidden />
        Add
      </button>
    </form>
  )
}
