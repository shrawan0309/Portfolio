import { useState, useEffect } from 'react';

export default function Contact() {
  const [config, setConfig] = useState({
    email_address: 'shrawansk103@gmail.com',
    location_text: 'Mumbai, India'
  });

  useEffect(() => {
    // Listen for config changes from SDK
    if (window.elementSdk) {
      window.onConfigChange = (newConfig) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
      };
    }
  }, []);

  return (
    <section 
      id="contact" 
      className="py-32 relative hero-gradient"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p 
            className="text-sm tracking-[0.2em] uppercase mb-4"
            style={{ color: 'var(--color-primary)' }}
          >
            Get in Touch
          </p>

          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">
            Let's Create<br />
            <span style={{ color: 'var(--color-primary)' }}>Something Amazing</span>
          </h2>

          <p 
            className="text-lg mb-12"
            style={{ color: 'var(--color-secondary)' }}
          >
            Have a project in mind? I'd love to hear about it. Let's discuss how we can work together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a 
              href={`mailto:${config.email_address}`}
              className="btn-primary px-8 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              {config.email_address}
            </a>

            <button className="btn-secondary px-8 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15.05 5A5 5 0 0119 8.95M15.05 1A9 9 0 0123 8.94m-1 7.98v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Schedule a Call
            </button>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center gap-2" style={{ color: 'var(--color-secondary)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{config.location_text}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
