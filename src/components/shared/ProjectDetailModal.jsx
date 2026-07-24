import { useEffect, useRef } from 'react';
import styles from './ProjectDetailModal.module.css';

export default function ProjectDetailModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className={styles.backdrop} onClick={onClose} aria-hidden="true">
      <div
        className={`${styles.modal} animate-fade-slide-up`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={e => e.stopPropagation()}
      >
        <button ref={closeRef} className={styles.close} onClick={onClose} aria-label="Close project detail">✕</button>
        <h3 id="modal-title" className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.stack}>
          {project.techStack.map(t => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
        {project.externalLink && (
          <a
            href={project.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            View Project →
          </a>
        )}
      </div>
    </div>
  );
}
