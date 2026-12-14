import styles from "./Backlog.module.css";

interface TagFilterProps {
  allTags: string[];
  selected: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}

export default function TagFilter({
  allTags,
  selected,
  onToggle,
  onClear,
}: TagFilterProps) {
  if (allTags.length === 0) return null;

  return (
    <div className={styles.filter} role="group" aria-label="Filter by tag">
      <span className={styles.label}>Filter</span>
      {allTags.map((tag) => {
        const active = selected.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            className={`${styles.chip} ${active ? styles.chipActive : ""}`}
            aria-pressed={active}
            onClick={() => onToggle(tag)}
          >
            {tag}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button type="button" className={styles.clear} onClick={onClear}>
          Clear
        </button>
      )}
    </div>
  );
}
