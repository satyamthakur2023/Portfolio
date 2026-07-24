import { useVisitorTracker } from '../../../hooks/useVisitorTracker';
import styles from './HeroSection.module.css';

const OWNER = 'Satyam Thakur';
const TAGLINE = 'I build intelligent systems — from scalable web apps to production ML models.';
const ROLES = ['Full-Stack Developer', 'AI Engineer', 'ML Researcher', 'Open Source Contributor'];

export default function HeroSection() {
  const { isReturning } = useVisitorTracker();

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      {/* Ambient background */}
      <div className={styles.bgGlow1} aria-hidden="true" />
      <div className={styles.bgGlow2} aria-hidden="true" />
      <div className={styles.bgGrid}  aria-hidden="true" />

      <div className={styles.inner}>
        {/* Left: text */}
        <div className={styles.textCol}>
          <div className={styles.statusPill}>
            <span className={styles.statusDot} />
            {isReturning ? 'Welcome back 👋' : 'Available for work'}
          </div>

          <h1 id="hero-heading" className={styles.heading}>
            {isReturning
              ? <>Good to see<br /><span className={styles.accent}>you again!</span></>
              : <>Hi, I'm<br /><span className={styles.accent}>{OWNER}</span></>
            }
          </h1>

          <div className={styles.rolesWrap} aria-label="Roles">
            {ROLES.map((r, i) => (
              <span key={r} className={styles.role} style={{ animationDelay: `${i * 0.1}s` }}>{r}</span>
            ))}
          </div>

          <p className={styles.tagline}>{TAGLINE}</p>

          <div className={styles.cta}>
            <a href="#projects" className={styles.btnPrimary}>
              <span>View Projects</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className={styles.btnSecondary}>Get in Touch</a>
          </div>

          <div className={styles.stats}>
            {[['5+', 'Years Exp.'], ['20+', 'Projects'], ['10+', 'ML Models']].map(([n, l]) => (
              <div key={l} className={styles.stat}>
                <span className={styles.statNum}>{n}</span>
                <span className={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image */}
        <div className={styles.imageCol} aria-hidden="true">
          <div className={styles.imageFrame}>
            <div className={styles.imageRing1} />
            <div className={styles.imageRing2} />
            <div className={styles.imageBg} />
            <img
              src="/character image.jpeg"
              alt="Portrait of Satyam Thakur"
              className={styles.portrait}
              onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
            />
            <div className={styles.portraitFallback} style={{ display: 'none' }}>ST</div>

            {/* Floating badges */}
            <div className={styles.badge1}>
              <span>🤖</span> AI Engineer
            </div>
            <div className={styles.badge2}>
              <span>⚡</span> React Expert
            </div>
            <div className={styles.badge3}>
              <span>🔥</span> PyTorch
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className={styles.scrollHint} aria-label="Scroll to about section">
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
      </a>
    </section>
  );
}
