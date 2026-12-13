import { useMemo } from 'react';
import Header, { NAV_ITEMS } from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useScrollSpy(sectionIds);

  return (
    <>
      <a className="skip-link" href="#projects">
        프로젝트로 건너뛰기
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
