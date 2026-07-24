import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './NavBar.module.css';

const NAV_ITEMS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

const THEME_META = {
  light: { icon: '☀️', label: 'Switch to dark mode',  next: 'dark' },
  dark:  { icon: '🌙', label: 'Switch to night mode', next: 'night' },
  night: { icon: '🌑', label: 'Switch to light mode', next: 'light' },
};

export default function NavBar() {
  const { theme, toggle, isTransitioning } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const meta = THEME_META[theme];

  return (
    <>
      <nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        aria-label="Main navigation"
      >
        {/* Brand — always visible */}
        <a href="#hero" className={styles.brand}>
          <span className={styles.brandAvatar}>
            <img
              src="/character image.jpeg"
              alt="Satyam Thakur"
              className={styles.brandImg}
              onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
            />
            <span className={styles.brandImgFallback} style={{ display: 'none' }}>ST</span>
          </span>
          <span className={styles.brandName}>
            <span className={styles.brandFirst}>Satyam</span>
            <span className={styles.brandLast}>Thakur</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className={styles.links} role="list">
          {NAV_ITEMS.map(item => (
            <li key={item.href}>
              <a href={item.href} className={styles.link}>{item.label}</a>
            </li>
          ))}
        </ul>

        {/* Right actions — ALWAYS visible */}
        <div className={styles.actions}>
          <button
            className={styles.themeBtn}
            onClick={toggle}
            disabled={isTransitioning}
            aria-disabled={isTransitioning}
            aria-label={meta.label}
            title={meta.label}
          >
            <span className={styles.themeIcon}>{meta.icon}</span>
          </button>

          <button
            className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            <span className={styles.hbar} />
            <span className={styles.hbar} />
            <span className={styles.hbar} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
        aria-hidden={!open}
      >
        <div className={styles.drawerInner}>
          <div className={styles.drawerProfile}>
            <img
              src="/character image.jpeg"
              alt="Satyam Thakur"
              className={styles.drawerAvatar}
              onError={e => { e.target.style.display = 'none'; }}
            />
            <div>
              <p className={styles.drawerName}>Satyam Thakur</p>
              <p className={styles.drawerRole}>Developer · AI · ML</p>
            </div>
          </div>
          <ul className={styles.drawerLinks} role="list">
            {NAV_ITEMS.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.drawerLink}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className={styles.backdrop}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
