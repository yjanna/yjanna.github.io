import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import Reveal from './Reveal';

/** 화면에 들어오면 0부터 목표값까지 세는 카운트업 숫자 */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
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

  return <span ref={ref}>{display}</span>;
}

const MARQUEE = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Responsive',
  'Web Accessibility',
  'GSAP',
  'Vue',
  'Sass',
  'Interaction',
  'Web Standards',
];

export default function Hero() {
  const responsiveCount = projects.filter((p) => p.tags.includes('반응형')).length;
  const vueCount = projects.filter((p) => p.tags.includes('VUE')).length;
  const coreSkills = skillGroups[0].skills;

  return (
    <section id="intro" className="section intro" aria-labelledby="intro-title">
      <div className="inner">
        <div className="bento bento-hero">
          <Reveal className="bento-cell cell-main">
            <article className="card card-main">
              <p className="eyebrow">
                <span className="status-dot" aria-hidden="true" />
                Portfolio · 2021 — Present
              </p>
              <h1 id="intro-title" className="intro-title">
                화면을 그리는
                <br />
                퍼블리셔, <span className="grad-text">안연주</span>
              </h1>
              <p className="intro-sub">
                {profile.nameEn} · {profile.roleEn}
              </p>
              <p className="intro-desc">{profile.intro}</p>
              <div className="intro-actions">
                <a className="btn btn-primary" href="#projects">
                  프로젝트 보기
                </a>
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal className="bento-cell cell-now" delay={80}>
            <article className="card card-now">
              <p className="card-label">Now</p>
              <p className="now-company">메가스터디교육</p>
              <p className="now-role">유초중사업본부 디자인팀 퍼블리싱파트 · 대리</p>
              <p className="now-period">2024.03 —</p>
            </article>
          </Reveal>

          <Reveal className="bento-cell cell-stat-a" delay={140}>
            <article className="card card-stat">
              <p className="stat-number">
                <CountUp value={projects.length} />
                <span className="stat-plus">+</span>
              </p>
              <p className="card-label">Projects</p>
            </article>
          </Reveal>

          <Reveal className="bento-cell cell-stat-b" delay={200}>
            <article className="card card-stat">
              <p className="stat-number">
                <CountUp value={responsiveCount} />
              </p>
              <p className="card-label">Responsive</p>
            </article>
          </Reveal>

          <Reveal className="bento-cell cell-stat-c" delay={260}>
            <article className="card card-stat">
              <p className="stat-number">
                <CountUp value={vueCount} />
              </p>
              <p className="card-label">Vue</p>
            </article>
          </Reveal>

          <Reveal className="bento-cell cell-skills" delay={320}>
            <article className="card card-skills">
              <p className="card-label">Core Stack</p>
              <ul className="chip-list">
                {coreSkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span className="marquee-group" key={copy}>
                {MARQUEE.map((word) => (
                  <span className="marquee-item" key={`${copy}-${word}`}>
                    {word}
                    <i>✦</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
