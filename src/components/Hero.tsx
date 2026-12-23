import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import Reveal from './Reveal';

/** 화면에 들어오면 0부터 목표값까지 세는 카운트업 숫자 */
function CountUp({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <div className="stat" ref={ref}>
      <span className="stat-number" aria-label={`${label} ${value}건`}>
        {display}
      </span>
      <span className="stat-label" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const responsiveCount = projects.filter((p) => p.tags.includes('반응형')).length;
  const vueCount = projects.filter((p) => p.tags.includes('VUE')).length;

  return (
    <section id="intro" className="section intro" aria-labelledby="intro-title">
      <div className="inner">
        <Reveal>
          <p className="intro-eyebrow">
            <span>Portfolio</span>
            <span aria-hidden="true">—</span>
            <span>2021 — Present</span>
          </p>
          <h1 id="intro-title" className="intro-title">
            안연주
            <span className="intro-title-en">
              {profile.nameEn}, {profile.roleEn}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={120}>
          <div className="intro-ko">
            <p>{profile.intro}</p>
            <div className="intro-menu">
              <a href="#about">About me</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="stats" role="list" aria-label="프로젝트 통계">
            <CountUp value={projects.length} label="Projects" />
            <CountUp value={responsiveCount} label="Responsive" />
            <CountUp value={vueCount} label="Vue" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
