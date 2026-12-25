const PROJECTS = [
  {
    id: 'little-lemon-ui',
    title: 'Little Lemon Restaurant UI',
    description:
      'Accessible reservation interface built with semantic HTML5, responsive CSS Grid, and client-side date validation.',
    accent: '#f4ce14',
    bg: '#495e57',
    tag: 'HTML5 · CSS3',
  },
  {
    id: 'react-calculator',
    title: 'React Running Calculator',
    description:
      'Interactive stateful calculator leveraging useRef, functional state updates, and Vitest component coverage.',
    accent: '#818cf8',
    bg: '#1e1b4b',
    tag: 'React · Hooks',
  },
  {
    id: 'lucky-shrub-db',
    title: 'Lucky Shrub Relational Schema',
    description:
      'Normalized 3NF database design with foreign-key constraints, aggregate reporting queries, and SQLite tests.',
    accent: '#34d399',
    bg: '#064e3b',
    tag: 'SQL · Relational DB',
  },
  {
    id: 'little-lemon-drf',
    title: 'Little Lemon REST API',
    description:
      'Django REST Framework backend featuring token auth, Manager/Delivery/Customer RBAC, and filtering.',
    accent: '#fb923c',
    bg: '#431407',
    tag: 'Django · DRF',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects-section" className="projects-section" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading">Featured Projects</h2>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="card-banner" style={{ backgroundColor: project.bg }}>
                <span className="card-pill" style={{ backgroundColor: project.accent, color: '#0f172a' }}>
                  {project.tag}
                </span>
              </div>
              <div className="card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href="#contactme-section" className="see-more">
                  Inquire about project &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
