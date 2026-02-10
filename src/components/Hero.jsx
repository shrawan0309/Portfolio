import { useState, useEffect } from 'react';

export default function Hero() {
  const [config, setConfig] = useState({
    hero_title: 'Shrawan Khatavkar',
    hero_subtitle: 'Creative Developer & Designer',
    hero_tagline: 'Crafting Digital Experiences'
  });

  useEffect(() => {
    // Listen for config changes from SDK
    if (window.elementSdk) {
      window.onConfigChange = (newConfig) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
      };
    }
  }, []);

  const renderTitle = () => {
    const nameParts = config.hero_title.split(' ');
    return (
      <>
        {nameParts[0]}
        <br />
        <span style={{ color: 'var(--color-primary)' }}>
          {nameParts.slice(1).join(' ')}
        </span>
      </>
    );
  };

  return (
    <section 
      id="hero"
      className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden perspective-container"
      style={{ minHeight: '100%' }}
    >
      {/* Geometric decorations */}
      <div className="geo-shape w-64 h-64 rounded-full top-20 left-10 float-animation opacity-30"></div>
      <div className="geo-shape w-32 h-32 rotate-45 top-40 right-20 float-animation float-delay-1 opacity-20"></div>
      <div className="geo-shape w-48 h-48 rounded-full bottom-20 right-40 float-animation float-delay-2 opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 py-32 text-center relative z-10">
        <p 
          className="text-sm tracking-[0.3em] uppercase mb-6 animate-slide-up delay-100"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.hero_tagline}
        </p>

        <h1 
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none animate-slide-up delay-200"
        >
          {renderTitle()}
        </h1>

        <p 
          className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 animate-slide-up delay-300"
          style={{ color: 'var(--color-secondary)' }}
        >
          {config.hero_subtitle}
        </p>

        <div className="flex gap-4 justify-center animate-slide-up delay-400 flex-col sm:flex-row">
          <a 
            href="#work" 
            className="btn-primary px-8 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2"
          >
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>

          <a 
            href="#contact" 
            className="btn-secondary px-8 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-slide-up delay-700">
          <div 
            className="w-6 h-10 border-2 rounded-full flex justify-center pt-2"
            style={{ borderColor: 'var(--color-secondary)' }}
          >
            <div 
              className="w-1 h-2 rounded-full animate-bounce"
              style={{ background: 'var(--color-primary)' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
