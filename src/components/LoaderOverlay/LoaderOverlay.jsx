import { useCallback } from 'react';
import { useLoader } from '../../hooks/useLoader';
import styles from './LoaderOverlay.module.css';

export default function LoaderOverlay({ onComplete }) {
  const cb = useCallback(onComplete, [onComplete]);
  const { progress, phase } = useLoader(cb);

  if (phase === 'done') return null;

  return (
    <div
      className={`${styles.overlay} ${phase === 'fading' ? styles.fading : ''}`}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading portfolio"
    >
      {/* Animated background grid */}
      <div className={styles.grid} aria-hidden="true" />

      {/* Floating orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.content}>
        {/* Avatar with ring */}
        <div className={styles.avatarWrap}>
          <div className={styles.ringOuter} />
          <div className={styles.ringInner} />
          <img
            src="/character image.jpeg"
            alt="Satyam Thakur"
            className={styles.avatar}
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
          <div className={styles.avatarFallback} style={{ display: 'none' }}>ST</div>
        </div>

        <h1 className={styles.name}>Satyam Thakur</h1>
        <p className={styles.tagline}>Developer &nbsp;·&nbsp; AI &nbsp;·&nbsp; ML</p>

        {/* Progress bar */}
        <div className={styles.barWrap}>
          <div className={styles.barTrack}>
            <div className={styles.barFill} style={{ width: `${progress}%` }}>
              <div className={styles.barGlow} />
            </div>
          </div>
          <span className={styles.percent}>{progress}%</span>
        </div>

        <p className={styles.hint}>Initialising experience…</p>
      </div>
    </div>
  );
}
