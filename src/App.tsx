import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientMarquee } from './components/ClientMarquee';
import { AboutAndDifferentials } from './components/AboutAndDifferentials';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { TrustBadges } from './components/TrustBadges';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

type ThemeMode = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('dual-vision-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('dual-vision-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#FCF9F7] text-[#24060D] dark:bg-[#0E0306] dark:text-[#FAF7F5] transition-colors duration-200">
          <ScrollProgress />
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <Hero theme={theme} onToggleTheme={toggleTheme} />
            <ClientMarquee />
            <AboutAndDifferentials />
            <Stats />
            <Services />
            <Portfolio />
            <CaseStudies />
            <Testimonials />
            <Pricing />
            <TrustBadges />
            <ContactSection />
          </main>
          <Footer theme={theme} onToggleTheme={toggleTheme} />
          <ScrollToTop />
          <FloatingWhatsApp />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
