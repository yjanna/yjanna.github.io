import { useEffect, useMemo, useRef, useState } from 'react';
import Header, { NAV_ITEMS } from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { projects } from './data/projects';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';

/** 해시 라우팅: #/projects/<id> 는 상세 페이지, 그 외 해시는 섹션 앵커 */
function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useScrollSpy(sectionIds);
  const hash = useHashRoute();

  const detailId = hash.startsWith('#/projects/') ? hash.slice('#/projects/'.length) : null;
  const detailProject = detailId ? projects.find((p) => p.id === detailId) : undefined;

  // 상세 페이지에서 섹션 앵커로 돌아올 때만 직접 스크롤합니다.
  // 홈 안에서의 앵커 이동은 브라우저 기본 동작(scroll-margin 적용)에 맡깁니다.
  const wasDetailRef = useRef(false);
  useEffect(() => {
    const wasDetail = wasDetailRef.current;
    wasDetailRef.current = Boolean(detailProject);
    if (!wasDetail || detailProject) return;
    const id = hash.replace('#', '');
    if (id && (sectionIds as string[]).includes(id)) {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
      });
    }
  }, [hash, detailProject, sectionIds]);

  return (
    <>
      <a className="skip-link" href="#projects">
        프로젝트로 건너뛰기
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />
      <main>
        {detailProject ? (
          <ProjectDetail project={detailProject} />
        ) : (
          <>
            <Hero />
            <Skills />
            <Projects />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
