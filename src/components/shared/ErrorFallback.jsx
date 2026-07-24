import styles from './ErrorFallback.module.css';

export default function ErrorFallback({ section = 'data' }) {
  return (
    <div className={styles.wrap} role="alert">
      <span className={styles.icon} aria-hidden="true">⚠️</span>
      <p>Couldn't load {section} data. Please refresh the page.</p>
    </div>
  );
}
