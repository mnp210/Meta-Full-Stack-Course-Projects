import useScrollVisibility from '../hooks/useScrollVisibility.js';

const SOCIALS = [
  { label: 'Email', href: 'mailto:amina@example.com' },
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
];

export default function Header() {
  const isVisible = useScrollVisibility();

  const handleAnchorClick = (anchor) => (e) => {
    e.preventDefault();
    const el = document.getElementById(`${anchor}-section`);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`site-header ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="container nav-bar">
        <nav aria-label="Social Links" className="nav-group">
          {SOCIALS.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Page Sections" className="nav-group">
          <a href="#projects-section" onClick={handleAnchorClick('projects')}>
            Projects
          </a>
          <a href="#contactme-section" onClick={handleAnchorClick('contactme')}>
            Contact Me
          </a>
        </nav>
      </div>
    </header>
  );
}
