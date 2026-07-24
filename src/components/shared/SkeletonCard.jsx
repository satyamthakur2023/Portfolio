import styles from './SkeletonCard.module.css';

export default function SkeletonCard() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.line} ${styles.title}`} />
      <div className={`${styles.line} ${styles.body}`} />
      <div className={`${styles.line} ${styles.body}`} />
      <div className={styles.tags}>
        <div className={`${styles.line} ${styles.tag}`} />
        <div className={`${styles.line} ${styles.tag}`} />
        <div className={`${styles.line} ${styles.tag}`} />
      </div>
    </div>
  );
}
