import styles from './ContactSection.module.css';

const LINKS = [
  { label: 'GitHub',   href: 'https://github.com/satyamthakur',          icon: '🐙' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/satyamthakur',     icon: '💼' },
  { label: 'Twitter',  href: 'https://twitter.com/satyamthakur',         icon: '🐦' },
];

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">
        <span className="section-label">05. Contact</span>
        Get In Touch
      </h2>
      <div className={styles.wrap}>
        <p className={styles.intro}>
          I'm always open to interesting projects, collaborations, or just a good conversation about AI.
          Drop me a line!
        </p>
        <a
          href="mailto:hello@satyamthakur.in"
          className={styles.emailBtn}
        >
          ✉️ hello@satyamthakur.in
        </a>
        <div className={styles.socials}>
          {LINKS.map(l => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label={`Visit ${l.label} profile`}
            >
              <span aria-hidden="true">{l.icon}</span>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
