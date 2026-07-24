import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import LoaderOverlay from './components/LoaderOverlay/LoaderOverlay';
import NavBar from './components/NavBar/NavBar';
import HeroSection from './components/sections/HeroSection/HeroSection';
import AboutSection from './components/sections/AboutSection/AboutSection';
import SkillsSection from './components/sections/SkillsSection/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection/ProjectsSection';
import ExperienceSection from './components/sections/ExperienceSection/ExperienceSection';
import ContactSection from './components/sections/ContactSection/ContactSection';
import ChatBot from './components/ChatBot/ChatBot';
import styles from './App.module.css';

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub',   href: 'https://github.com/satyamthakur',       icon: '🐙' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/satyamthakur',  icon: '💼' },
  { label: 'Twitter',  href: 'https://twitter.com/satyamthakur',      icon: '🐦' },
];

const TECH_BADGES = ['React', 'Python', 'PyTorch', 'Node.js', 'AWS', 'Docker'];

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ThemeProvider>
      <LoaderOverlay onComplete={() => setLoaded(true)} />
      {loaded && (
        <div className={`${styles.layout} animate-fade-in`}>
          <NavBar />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
          </main>

          {/* ── Rich Footer ── */}
          <footer className={styles.footer} aria-label="Site footer">
            {/* Top wave divider */}
            <div className={styles.footerWave} aria-hidden="true">
              <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="var(--color-bg-secondary)" />
              </svg>
            </div>

            <div className={styles.footerBody}>
              <div className={styles.footerGrid}>

                {/* Col 1 — Brand */}
                <div className={styles.footerBrandCol}>
                  <a href="#hero" className={styles.footerBrand}>
                    <span className={styles.footerLogoBox}>ST</span>
                    <span className={styles.footerBrandName}>Satyam Thakur</span>
                  </a>
                  <p className={styles.footerBio}>
                    Full-Stack Developer & AI/ML Engineer building intelligent systems that scale.
                  </p>
                  <div className={styles.footerSocials}>
                    {SOCIAL_LINKS.map(s => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.footerSocialBtn}
                        aria-label={s.label}
                        title={s.label}
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Col 2 — Navigation */}
                <div className={styles.footerCol}>
                  <p className={styles.footerColTitle}>Navigation</p>
                  <ul className={styles.footerLinks}>
                    {NAV_LINKS.map(l => (
                      <li key={l.href}>
                        <a href={l.href} className={styles.footerLink}>
                          <span aria-hidden="true">›</span> {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 3 — Tech Stack */}
                <div className={styles.footerCol}>
                  <p className={styles.footerColTitle}>Tech Stack</p>
                  <div className={styles.footerTags}>
                    {TECH_BADGES.map(t => (
                      <span key={t} className={styles.footerTag}>{t}</span>
                    ))}
                  </div>
                  <p className={styles.footerColTitle} style={{ marginTop: '1.25rem' }}>Contact</p>
                  <a href="mailto:hello@satyamthakur.in" className={styles.footerEmail}>
                    ✉️ hello@satyamthakur.in
                  </a>
                </div>

                {/* Col 4 — Status card */}
                <div className={styles.footerCol}>
                  <p className={styles.footerColTitle}>Status</p>
                  <div className={styles.footerStatusCard}>
                    <div className={styles.footerStatusRow}>
                      <span className={styles.footerStatusDot} />
                      <span className={styles.footerStatusText}>Available for work</span>
                    </div>
                    <p className={styles.footerStatusSub}>Open to freelance, full-time & collaborations</p>
                    <a href="#contact" className={styles.footerHireBtn}>Hire Me</a>
                  </div>
                  <div className={styles.footerAINote}>
                    <span aria-hidden="true">🤖</span>
                    <span>AI assistant active — ask me anything!</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom bar */}
            <div className={styles.footerBottom}>
              <div className={styles.footerBottomInner}>
                <p className={styles.footerCopy}>
                  © {new Date().getFullYear()} Satyam Thakur · Designed & built with ❤️ using React
                </p>
                <div className={styles.footerBottomRight}>
                  <span className={styles.footerMadeWith}>Made in 🇮🇳 India</span>
                  <a href="#hero" className={styles.backTop} aria-label="Back to top">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M7 11V3M3 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Top
                  </a>
                </div>
              </div>
            </div>
          </footer>

          {/* Floating AI ChatBot */}
          <ChatBot />
        </div>
      )}
    </ThemeProvider>
  );
}
