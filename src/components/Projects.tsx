import { projects, type Project } from '../data/projects';
import { megastudyWorks } from '../data/megastudyWorks';
import Reveal from './Reveal';

/** 회사별 섹션 (최신순). group 값과 일치해야 합니다. */
const COMPANY_SECTIONS = [
  { group: '메가스터디교육', label: '메가스터디교육', period: '2024.03 ~' },
  { group: '프리랜서', label: '프리랜서', period: '2023.12 ~ 2024.02' },
  { group: '(주)아이디벨', label: '(주)아이디벨', period: '2021.09 ~ 2023.11' },
] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const worksCount = megastudyWorks[project.id]?.length ?? 0;
  return (
    <li className="index-row">
      <a
        className="index-link"
        href={`#/projects/${project.id}`}
        aria-label={`${project.title} 상세 페이지로 이동`}
      >
        <span className="index-num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="index-main">
          <span className="index-title">
            {project.title}
            {worksCount > 0 && <span className="index-works">작업 {worksCount}건</span>}
          </span>
          <span className="index-tags" aria-hidden="true">
            {project.tags.join(' · ')}
          </span>
        </span>
        <span className="index-period">{project.period}</span>
        <span className="index-arrow" aria-hidden="true">
          →
        </span>
        {project.image && (
          <span className="index-thumb" aria-hidden="true">
            <img src={project.image} alt="" loading="lazy" />
          </span>
        )}
      </a>
    </li>
  );
}

export default function Projects() {
  let runningIndex = 0;
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="inner">
        <Reveal>
          <div className="section-head">
            <span className="section-num" aria-hidden="true">
              03
            </span>
            <h2 id="projects-title" className="section-title">
              Projects
            </h2>
            <span className="section-note">전체 {projects.length}건 · 최신순</span>
          </div>
        </Reveal>

        {COMPANY_SECTIONS.map((company) => {
          const items = projects.filter((p) => p.group === company.group);
          const start = runningIndex;
          runningIndex += items.length;
          return (
            <div className="company-block" key={company.group}>
              <Reveal>
                <div className="company-head">
                  <h3 className="company-name">{company.label}</h3>
                  <span className="company-period">{company.period}</span>
                  <span className="company-count">{items.length}개 프로젝트</span>
                </div>
              </Reveal>
              <ol className="index-list">
                {items.map((project, i) => (
                  <ProjectRow key={project.id} project={project} index={start + i} />
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
