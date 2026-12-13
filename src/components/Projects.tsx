import { useMemo, useState } from 'react';
import { projects, type Project } from '../data/projects';
import { megastudyWorks } from '../data/megastudyWorks';
import Reveal from './Reveal';

/** 회사 탭 (최신순). group 값과 일치해야 합니다. */
const COMPANY_TABS = [
  { group: '메가스터디교육', label: '메가스터디교육', period: '2024.03 ~' },
  { group: '프리랜서', label: '프리랜서', period: '2023.12 ~ 2024.02' },
  { group: '(주)아이디벨', label: '(주)아이디벨', period: '2021.09 ~ 2023.11' },
] as const;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const worksCount = megastudyWorks[project.id]?.length ?? 0;
  return (
    <li className="project-card" style={{ animationDelay: `${Math.min(index, 11) * 45}ms` }}>
      <a
        className="project-card-button"
        href={`#/projects/${project.id}`}
        aria-label={`${project.title} 상세 페이지로 이동`}
      >
        <span className="project-image">
          {project.image ? (
            <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy" />
          ) : (
            <span className="project-placeholder" aria-hidden="true">
              <span className="en-font">{project.group}</span>
              <strong>{project.title}</strong>
            </span>
          )}
        </span>
        <span className="badge-group" aria-hidden="true">
          {project.tags.map((tag) => (
            <span key={tag}># {tag}</span>
          ))}
        </span>
        <span className="project-title">{project.title}</span>
        <span className="project-period">
          {project.period}
          {worksCount > 0 && <span className="project-works-count">작업 {worksCount}건</span>}
        </span>
        <span className="project-more" aria-hidden="true">
          →
        </span>
      </a>
    </li>
  );
}

export default function Projects() {
  const [activeGroup, setActiveGroup] = useState<string>(COMPANY_TABS[0].group);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const tab of COMPANY_TABS) {
      map.set(tab.group, projects.filter((p) => p.group === tab.group).length);
    }
    return map;
  }, []);

  const visible = useMemo(
    () => projects.filter((p) => p.group === activeGroup),
    [activeGroup],
  );
  const activeTab = COMPANY_TABS.find((tab) => tab.group === activeGroup);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="inner">
        <Reveal>
          <h2 id="projects-title" className="section-title en-font">
            Projects
          </h2>
        </Reveal>

        <div className="company-tabs" role="tablist" aria-label="회사별 프로젝트">
          {COMPANY_TABS.map((tab) => (
            <button
              key={tab.group}
              type="button"
              role="tab"
              aria-selected={activeGroup === tab.group}
              className={activeGroup === tab.group ? 'is-active' : undefined}
              onClick={() => setActiveGroup(tab.group)}
            >
              {tab.label}
              <span className="company-tab-period en-font">{tab.period}</span>
              <span className="filter-count">{counts.get(tab.group)}</span>
            </button>
          ))}
        </div>

        <p className="filter-result" aria-live="polite">
          {activeTab?.label} · {activeTab?.period} · {visible.length}개 프로젝트
        </p>

        {/* key에 activeGroup을 넣어 탭이 바뀔 때 카드 등장 애니메이션이 다시 실행됩니다. */}
        <ul className="project-grid" key={activeGroup}>
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
