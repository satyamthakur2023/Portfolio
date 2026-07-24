import { useDynamicData } from '../../../hooks/useDynamicData';
import SkeletonCard from '../../shared/SkeletonCard';
import ErrorFallback from '../../shared/ErrorFallback';
import styles from './ExperienceSection.module.css';

function formatDate(d) {
  if (d === 'present') return 'Present';
  const [y, m] = d.split('-');
  return new Date(y, m - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ExperienceSection() {
  const { data, loading, error } = useDynamicData('/data/experience.json');

  return (
    <section id="experience" style={{ background: 'var(--color-section-alt)', padding: '6rem 1.5rem' }} aria-labelledby="exp-heading">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h2 id="exp-heading">
          <span className="section-label">04. Experience</span>
          Work History
        </h2>

        {loading && (
          <div className={styles.list}>
            {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {error && <ErrorFallback section="experience" />}

        {data && (
          <div className={styles.list}>
            {data.map(exp => (
              <div key={exp.id} className={styles.card}>
                <div className={styles.dot} aria-hidden="true" />
                <div className={styles.body}>
                  <div className={styles.header}>
                    <div>
                      <h3 className={styles.role}>{exp.role}</h3>
                      <p className={styles.company}>{exp.company}</p>
                    </div>
                    <span className={styles.dates}>
                      {formatDate(exp.startDate)} — {formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className={styles.desc}>{exp.description}</p>
                  <ul className={styles.highlights}>
                    {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                  <div className={styles.stack}>
                    {exp.techStack.map(t => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
