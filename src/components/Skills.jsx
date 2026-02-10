export default function Skills() {
  const skills = [
    { name: 'UI/UX Design', percentage: 95 },
    { name: 'Frontend Development', percentage: 90 },
    { name: '3D & Motion Design', percentage: 85 },
    { name: 'Brand Strategy', percentage: 88 }
  ];

  const tools = [
    { icon: '⚛️', name: 'React' },
    { icon: '🎨', name: 'Figma' },
    { icon: '🔷', name: 'TypeScript' },
    { icon: '🌐', name: 'Three.js' },
    { icon: '💚', name: 'Node.js' },
    { icon: '🎬', name: 'After Effects' },
    { icon: '🎭', name: 'GSAP' },
    { icon: '🐍', name: 'Python' },
    { icon: '☁️', name: 'AWS' }
  ];

  return (
    <section 
      id="skills" 
      className="py-32 relative"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p 
              className="text-sm tracking-[0.2em] uppercase mb-4"
              style={{ color: 'var(--color-primary)' }}
            >
              Expertise
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
              Skills & <span style={{ color: 'var(--color-primary)' }}>Tools</span>
            </h2>
            <p 
              className="text-lg mb-12"
              style={{ color: 'var(--color-secondary)' }}
            >
              I specialize in creating seamless digital experiences using modern technologies and design principles.
            </p>

            {/* Skills List */}
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span>{skill.name}</span>
                    <span style={{ color: 'var(--color-primary)' }}>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress"
                      style={{
                        width: `${skill.percentage}%`,
                        animationDelay: `${index * 0.2}s`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-3 gap-4 content-start">
            {tools.map((tool) => (
              <div 
                key={tool.name}
                className="card-3d p-6 rounded-2xl text-center"
                style={{ background: 'var(--color-surface)' }}
              >
                <div className="text-3xl mb-3">{tool.icon}</div>
                <p className="text-sm">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
