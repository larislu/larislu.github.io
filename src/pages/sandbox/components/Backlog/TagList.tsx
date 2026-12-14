import styles from './Backlog.module.css'

export default function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className={styles.tagList}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  )
}
