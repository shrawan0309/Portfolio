import { useEffect } from 'react';

export default function Navigation() {
  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleNavClick = (e) => {
      if (e.target.tagName === 'A' && e.target.hash) {
        e.preventDefault();
        const target = document.querySelector(e.target.hash);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleNavClick);
    return () => document.removeEventListener('click', handleNavClick);
  }, []);

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{
        background: 'rgba(10, 10, 15, 0.8)',
        borderBottom: '1px solid rgba(201, 169, 98, 0.1)'
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 relative" style={{height: '56px'}}>
        <a
          href="#"
          className="absolute left-6 top-1/2 transform -translate-y-1/2 text-2xl font-display font-bold tracking-tight"
          style={{ color: 'var(--color-primary)' }}
        >
          SK<span style={{ color: 'var(--color-text)' }}>.</span>
        </a>

        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-8 text-sm tracking-wide" style={{ color: 'var(--color-secondary)' }}>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
          <button className="btn-primary px-5 py-2 rounded-full text-sm font-medium">Let's Talk</button>
        </div>
      </nav>
    </header>
  );
}
