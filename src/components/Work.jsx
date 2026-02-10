export default function Work() {
  const projects = [
    {
      id: 1,
      category: 'Web Design',
      title: 'E-Commerce Platform',
      description: 'A luxurious shopping experience with 3D product visualization',
      emoji: '🎨',
      gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
    },
    {
      id: 2,
      category: 'Mobile App',
      title: 'Finance Dashboard',
      description: 'Intuitive financial tracking with stunning data visualization',
      emoji: '📱',
      gradient: 'linear-gradient(135deg, #2d132c 0%, #801336 100%)'
    },
    {
      id: 3,
      category: 'Branding',
      title: 'Startup Identity',
      description: 'Complete brand identity for a tech startup',
      emoji: '🚀',
      gradient: 'linear-gradient(135deg, #0f3460 0%, #16537e 100%)'
    },
    {
      id: 4,
      category: 'Interactive',
      title: '3D Experience',
      description: 'Immersive web experience with WebGL animations',
      emoji: '✨',
      gradient: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)'
    }
  ];

  return (
    <section 
      id="work" 
      className="py-32 relative"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p 
            className="text-sm tracking-[0.2em] uppercase mb-4"
            style={{ color: 'var(--color-primary)' }}
          >
            Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Selected <span style={{ color: 'var(--color-primary)' }}>Works</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 perspective-container">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="card-3d project-card rounded-3xl overflow-hidden group"
            >
              <div 
                className="aspect-video relative"
                style={{ background: project.gradient }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">{project.emoji}</div>
                </div>

                <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="btn-primary px-6 py-3 rounded-full text-sm">
                    View Project
                  </button>
                </div>
              </div>

              <div className="p-6">
                <p 
                  className="text-sm mb-2"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {project.category}
                </p>
                <h3 className="font-display text-xl font-bold mb-2">
                  {project.title}
                </h3>
                <p 
                  className="text-sm"
                  style={{ color: 'var(--color-secondary)' }}
                >
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
