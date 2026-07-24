import styles from './AboutSection.module.css';

const COMPETENCIES = [
  'Full-Stack Web Development',
  'Machine Learning & Deep Learning',
  'Natural Language Processing',
  'Computer Vision',
  'Cloud Architecture (AWS)',
  'MLOps & Model Deployment',
];

export default function AboutSection() {
  return (
    <section id="about" style={{ background: 'var(--color-section-alt)' }} aria-labelledby="about-heading">
      <div className={styles.wrap}>
        <h2 id="about-heading">
          <span className="section-label">01. About</span>
          Who I Am
        </h2>
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.imageFrame}>
              <div className={styles.imageDeco} aria-hidden="true" />
              <img
                src="/character image.jpeg"
                alt="Portrait of Satyam Thakur"
                className={styles.avatar}
                onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
              />
              <div className={styles.avatarFallback} style={{ display: 'none' }}>ST</div>
            </div>
            <div className={styles.imageStats}>
              <div className={styles.imageStat}><strong>5+</strong><span>Years</span></div>
              <div className={styles.imageStat}><strong>20+</strong><span>Projects</span></div>
              <div className={styles.imageStat}><strong>10+</strong><span>ML Models</span></div>
            </div>
          </div>

          <div className={styles.textCol}>
            <p className={styles.bio}>
              I'm a passionate developer and AI/ML engineer with 5+ years of experience building
              scalable web applications and intelligent systems. I thrive at the intersection of
              software engineering and machine learning — turning research ideas into production-ready products.
            </p>
            <p className={styles.bio}>
              When I'm not training models or shipping features, I contribute to open-source projects,
              write technical articles, and mentor aspiring developers in the community.
            </p>

            <div className={styles.compSection}>
              <p className={styles.compTitle}>Core Competencies</p>
              <ul className={styles.competencies}>
                {COMPETENCIES.map(c => (
                  <li key={c}>
                    <span className={styles.dot} aria-hidden="true">▹</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <a href="#contact" className={styles.resumeBtn}>
              Download Resume
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M7 1v8M3 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
