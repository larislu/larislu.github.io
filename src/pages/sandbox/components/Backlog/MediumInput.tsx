import styles from './Backlog.module.css'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { InputHTMLAttributes, KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useMediumOptions } from './mediumOptions'
import { TOOLBOX_ROOT_ID } from '../../toolboxRoot'

interface MediumInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'list'> {
  value: string
  onValueChange: (value: string) => void
}

// Suggestions that start with the typed text, leaving out an exact match.
function matchingOptions(options: string[], value: string): string[] {
  const query = value.trimStart().toLocaleLowerCase()
  return options.filter((option) => {
    const lower = option.toLocaleLowerCase()
    return lower.startsWith(query) && lower !== query
  })
}

// A text input that suggests mediums already used in the backlog.
export default function MediumInput({
  value,
  onValueChange,
  onKeyDown,
  onBlur,
  onClick,
  ...inputProps
}: MediumInputProps) {
  const listId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  // Index of the highlighted suggestion, or -1 for none.
  const [active, setActive] = useState(-1)
  const matches = matchingOptions(useMediumOptions(), value)
  const showList = open && matches.length > 0

  // The list is fixed-positioned in the toolbox root (not inside the table's scroll
  // box, which would clip it). It stays in the root so the toolbox colors apply.
  // Its position is set through CSS variables and follows the input on scroll.
  useLayoutEffect(() => {
    if (!showList) return
    const place = () => {
      const input = inputRef.current?.getBoundingClientRect()
      const list = listRef.current
      if (!input || !list) return
      list.style.setProperty('--dropdown-top', `${input.bottom + 4}px`)
      list.style.setProperty('--dropdown-left', `${input.left}px`)
      list.style.setProperty('--dropdown-width', `${input.width}px`)
    }
    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
    }
  }, [showList])

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const close = () => {
    setOpen(false)
    setActive(-1)
  }

  const pick = (option: string) => {
    onValueChange(option)
    close()
  }

  // Handles keys for the list; anything else goes to the caller's onKeyDown.
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const count = matches.length
    if (e.key === 'ArrowDown' && count > 0) {
      e.preventDefault()
      setOpen(true)
      setActive((i) => (i + 1) % count)
      return
    }
    if (e.key === 'ArrowUp' && count > 0) {
      e.preventDefault()
      setOpen(true)
      setActive((i) => (i <= 0 ? count - 1 : i - 1))
      return
    }
    if (showList && e.key === 'Enter' && active >= 0) {
      // Stop the row or form from also saving.
      e.preventDefault()
      e.stopPropagation()
      pick(matches[active])
      return
    }
    if (showList && e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      close()
      return
    }
    if (e.key === 'Tab') close()
    onKeyDown?.(e)
  }

  return (
    <>
      <input
        {...inputProps}
        ref={inputRef}
        value={value}
        onChange={(e) => {
          onValueChange(e.target.value)
          setOpen(true)
          setActive(-1)
        }}
        onClick={(e) => {
          setOpen(true)
          onClick?.(e)
        }}
        onKeyDown={handleKeyDown}
        onBlur={(e) => {
          close()
          onBlur?.(e)
        }}
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
      />
      {showList &&
        createPortal(
          <ul ref={listRef} id={listId} role="listbox" className={styles.suggestions}>
            {matches.map((option, i) => (
              <li
                key={option}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={`${styles.suggestion} ${i === active ? styles.suggestionActive : ''}`}
                // Keeps focus in the input, so a cell editor doesn't save on blur.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(option)}
              >
                {option}
              </li>
            ))}
          </ul>,
          document.getElementById(TOOLBOX_ROOT_ID) ?? document.body,
        )}
    </>
  )
}
