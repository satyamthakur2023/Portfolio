import { useState } from 'react';
import { useDynamicData } from '../../../hooks/useDynamicData';
import SkeletonCard from '../../shared/SkeletonCard';
import ErrorFallback from '../../shared/ErrorFallback';
import ProjectDetailModal from '../../shared/ProjectDetailModal';
import styles from './ProjectsSection.module.css';

export default function ProjectsSection() {
  const { data, loading, error } = useDynamicData('/data/projects.json');
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">
        <span className="section-label">03. Projects</span>
        Featured Work
      </h2>

      {loading && (
        <div className={styles.grid}>
          {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {error && <ErrorFallback section="projects" />}

      {data && (
        <div className={styles.grid}>
          {data.map(project => (
            <button
              key={project.id}
              className={styles.card}
              onClick={() => setSelected(project)}
              aria-label={`View details for ${project.title}`}
            >
              {project.featured && <span className={styles.featured}>Featured</span>}
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.desc}>{project.description}</p>
              <div className={styles.stack}>
                {project.techStack.slice(0, 3).map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
                {project.techStack.length > 3 && (
                  <span className={styles.tag}>+{project.techStack.length - 3}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
