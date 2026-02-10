import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useCursorGlow } from './hooks/useCursorGlow';
import './styles/globals.css';

const defaultConfig = {
  hero_title: 'Shrawan Khatavkar',
  hero_subtitle: 'Creative Developer & Designer',
  hero_tagline: 'Crafting Digital Experiences',
  about_text: "I'm a passionate creative developer with over 5 years of experience crafting immersive digital experiences. I believe in the perfect blend of aesthetics and functionality, creating solutions that not only look stunning but perform exceptionally.",
  email_address: 'hello@shrawan.dev',
  location_text: 'Mumbai, India',
  background_color: '#0a0a0f',
  surface_color: '#16161f',
  text_color: '#f5f5f7',
  primary_color: '#c9a962',
  secondary_color: '#6b7280',
  font_family: 'Space Grotesk',
  font_size: 16
};

function App() {
  const cursorPos = useCursorGlow();
  const [config, setConfig] = useState({ ...defaultConfig });

  useEffect(() => {
    // Update colors
    document.documentElement.style.setProperty('--color-bg', config.background_color || defaultConfig.background_color);
    document.documentElement.style.setProperty('--color-surface', config.surface_color || defaultConfig.surface_color);
    document.documentElement.style.setProperty('--color-text', config.text_color || defaultConfig.text_color);
    document.documentElement.style.setProperty('--color-primary', config.primary_color || defaultConfig.primary_color);
    document.documentElement.style.setProperty('--color-secondary', config.secondary_color || defaultConfig.secondary_color);

    // Update fonts
    const customFont = config.font_family || defaultConfig.font_family;
    const baseSize = config.font_size || defaultConfig.font_size;
    document.body.style.fontFamily = `${customFont}, sans-serif`;
    document.body.style.fontSize = `${baseSize}px`;
  }, [config]);

  useEffect(() => {
    // Setup SDK integration
    window.onConfigChange = (newConfig) => {
      setConfig(prev => ({ ...defaultConfig, ...prev, ...newConfig }));
    };

    function mapToCapabilities() {
      return {
        recolorables: [
          {
            get: () => config.background_color || defaultConfig.background_color,
            set: (value) => {
              setConfig(prev => ({ ...prev, background_color: value }));
              window.elementSdk?.setConfig({ background_color: value });
            }
          },
          {
            get: () => config.surface_color || defaultConfig.surface_color,
            set: (value) => {
              setConfig(prev => ({ ...prev, surface_color: value }));
              window.elementSdk?.setConfig({ surface_color: value });
            }
          },
          {
            get: () => config.text_color || defaultConfig.text_color,
            set: (value) => {
              setConfig(prev => ({ ...prev, text_color: value }));
              window.elementSdk?.setConfig({ text_color: value });
            }
          },
          {
            get: () => config.primary_color || defaultConfig.primary_color,
            set: (value) => {
              setConfig(prev => ({ ...prev, primary_color: value }));
              window.elementSdk?.setConfig({ primary_color: value });
            }
          },
          {
            get: () => config.secondary_color || defaultConfig.secondary_color,
            set: (value) => {
              setConfig(prev => ({ ...prev, secondary_color: value }));
              window.elementSdk?.setConfig({ secondary_color: value });
            }
          }
        ],
        borderables: [],
        fontEditable: {
          get: () => config.font_family || defaultConfig.font_family,
          set: (value) => {
            setConfig(prev => ({ ...prev, font_family: value }));
            window.elementSdk?.setConfig({ font_family: value });
          }
        },
        fontSizeable: {
          get: () => config.font_size || defaultConfig.font_size,
          set: (value) => {
            setConfig(prev => ({ ...prev, font_size: value }));
            window.elementSdk?.setConfig({ font_size: value });
          }
        }
      };
    }

    function mapToEditPanelValues() {
      return new Map([
        ['hero_title', config.hero_title || defaultConfig.hero_title],
        ['hero_subtitle', config.hero_subtitle || defaultConfig.hero_subtitle],
        ['hero_tagline', config.hero_tagline || defaultConfig.hero_tagline],
        ['about_text', config.about_text || defaultConfig.about_text],
        ['email_address', config.email_address || defaultConfig.email_address],
        ['location_text', config.location_text || defaultConfig.location_text]
      ]);
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange: window.onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      });
    }
  }, [config]);

  return (
    <div style={{ position: 'relative' }}>
      <div 
        className="cursor-glow"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`
        }}
      ></div>

      <div className="main-wrapper">
        <Navigation />
        <Hero />
        <About />
        <Work />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
