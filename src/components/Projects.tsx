import { projects, type Project } from '../data/projects';
import { megastudyWorks } from '../data/megastudyWorks';
import Reveal from './Reveal';

/** 회사별 섹션 (최신순). group 값과 일치해야 합니다. */
const COMPANY_SECTIONS = [
  { group: '메가스터디교육', label: '메가스터디교육', period: '2024.03 ~' },
  { group: '프리랜서', label: '프리랜서', period: '2023.12 ~ 2024.02' },
  { group: '(주)아이디벨', label: '(주)아이디벨', period: '2021.09 ~ 2023.11' },
] as const;

/** 벤토 카드 크기 패턴 (메가스터디 5개: 넓게-좁게-좁게-넓게-풀) */
const MEGA_SPANS = ['span-7', 'span-5', 'span-5', 'span-7', 'span-12'];

function ProjectCard({ project }: { project: Project }) {
  const worksCount = megastudyWorks[project.id]?.length ?? 0;
  return (
    <a
      className="card card-project"
      href={`#/projects/${project.id}`}
      aria-label={`${project.title} 상세 페이지로 이동`}
    >
      <span className="project-media" aria-hidden="true">
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" />
        ) : (
          <span className="project-placeholder">{project.group}</span>
        )}
        <span className="project-arrow">↗</span>
      </span>
      <span className="project-body">
        <span className="project-meta">
          {project.period}
          {worksCount > 0 && <span className="works-badge">대표 작업 {worksCount}건</span>}
        </span>
        <span className="project-title">{project.title}</span>
        <span className="project-tags" aria-hidden="true">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
      </span>
    </a>
  );
}

function ArchiveRow({ project }: { project: Project }) {
  return (
    <li>
      <a
        className="archive-link"
        href={`#/projects/${project.id}`}
        aria-label={`${project.title} 상세 페이지로 이동`}
      >
        <span className="archive-title">{project.title}</span>
        <span className="archive-tags" aria-hidden="true">
          {project.tags.join(' · ')}
        </span>
        <span className="archive-period">{project.period}</span>
        <span className="archive-arrow" aria-hidden="true">
          →
        </span>
      </a>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="inner">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">03 · Selected work</p>
            <h2 id="projects-title" className="section-title">
              Projects
            </h2>
            <p className="section-note">대표 프로젝트 {projects.length}건 · 최신순</p>
          </div>
        </Reveal>

        {COMPANY_SECTIONS.map((company) => {
          const items = projects.filter((p) => p.group === company.group);
          const isMega = company.group === '메가스터디교육';
          const isFreelance = company.group === '프리랜서';
          const featured = isMega || isFreelance ? items : items.filter((p) => p.featured);
          const archive = isMega || isFreelance ? [] : items.filter((p) => !p.featured);

          return (
            <div className="company-block" key={company.group}>
              <Reveal>
                <div className="company-head">
                  <h3 className="company-name">{company.label}</h3>
                  <span className="company-period">{company.period}</span>
                </div>
              </Reveal>

              <div className="bento bento-projects">
                {featured.map((project, i) => (
                  <Reveal
                    key={project.id}
                    className={`bento-cell ${
                      isMega ? MEGA_SPANS[i % MEGA_SPANS.length] : isFreelance ? 'span-12' : 'span-6'
                    }`}
                    delay={Math.min(i, 5) * 70}
                  >
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>

              {archive.length > 0 && (
                <Reveal>
                  <div className="archive">
                    <p className="card-label">Archive · 그 외 프로젝트 {archive.length}건</p>
                    <ul className="archive-list">
                      {archive.map((project) => (
                        <ArchiveRow key={project.id} project={project} />
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
