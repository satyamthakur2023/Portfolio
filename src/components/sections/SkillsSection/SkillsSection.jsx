import styles from './SkillsSection.module.css';

const SKILLS = {
  Languages:     { icon: '💻', items: ['Python', 'JavaScript', 'TypeScript', 'Go', 'SQL', 'Bash'] },
  Frameworks:    { icon: '⚛️', items: ['React', 'Next.js', 'FastAPI', 'Node.js', 'Express', 'Django'] },
  'AI/ML Tools': { icon: '🤖', items: ['PyTorch', 'TensorFlow', 'HuggingFace', 'scikit-learn', 'ONNX', 'LangChain'] },
  DevOps:        { icon: '🚀', items: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'Terraform', 'MLflow'] },
};

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">
        <span className="section-label">02. Skills</span>
        Tech Stack
      </h2>
      <div className={styles.grid}>
        {Object.entries(SKILLS).map(([cat, { icon, items }]) => (
          <div key={cat} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon} aria-hidden="true">{icon}</span>
              <h3 className={styles.category}>{cat}</h3>
            </div>
            <div className={styles.tags}>
              {items.map(skill => (
                <span key={skill} className={styles.tag}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
