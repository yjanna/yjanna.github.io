import { useEffect } from 'react';
import type { Project } from '../data/projects';
import { megastudyWorks } from '../data/megastudyWorks';
import Reveal from './Reveal';

const TODO_TEXT = '아직 작성되지 않았습니다. src/data/projects.ts에서 채워주세요.';

/**
 * 프로젝트 상세 페이지 (#/projects/<id>)
 * 메가스터디교육 카테고리 카드는 연도별 작업 목록까지 함께 보여줍니다.
 */
export default function ProjectDetail({ project }: { project: Project }) {
  const works = megastudyWorks[project.id] ?? [];
  const years = [...new Set(works.map((w) => w.year))].sort((a, b) => b - a);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${project.title} — Anna's Portfolio`;
    return () => {
      document.title = "Anna's Portfolio — 웹 퍼블리셔 안연주";
    };
  }, [project.title]);

  return (
    <section className="section detail" aria-labelledby="detail-title">
      <div className="inner">
        <a className="detail-back" href="#projects">
          <span aria-hidden="true">←</span> Projects
        </a>

        <Reveal>
          <p className="detail-group">
            {project.group} · {project.period}
            {works.length > 0 && <span className="detail-count">작업 {works.length}건</span>}
          </p>
          <h2 id="detail-title" className="detail-title">
            {project.title}
          </h2>
          <ul className="badge-group" aria-label="프로젝트 태그">
            {project.tags.map((tag) => (
              <li key={tag}># {tag}</li>
            ))}
          </ul>
        </Reveal>

        {project.pcImage && project.mobileImage ? (
          <Reveal delay={80}>
            <div className="mockup" aria-label={`${project.title} PC와 모바일 화면`}>
              <figure className="mockup-pc">
                <span className="mockup-browser-bar" aria-hidden="true">
                  <span className="mockup-dot" />
                  <span className="mockup-dot" />
                  <span className="mockup-dot" />
                  <span className="mockup-url en-font">{project.group}</span>
                </span>
                <img src={project.pcImage} alt={`${project.imageAlt ?? project.title} PC 화면`} />
              </figure>
              <figure className="mockup-phone">
                <span className="mockup-notch" aria-hidden="true" />
                <img
                  src={project.mobileImage}
                  alt={`${project.imageAlt ?? project.title} 모바일 화면`}
                />
              </figure>
            </div>
          </Reveal>
        ) : (
          project.image && (
            <Reveal delay={80}>
              <div className="detail-image">
                <img src={project.image} alt={project.imageAlt ?? ''} />
              </div>
            </Reveal>
          )
        )}

        <dl className="modal-detail detail-meta">
          <div>
            <dt>역할</dt>
            <dd className={project.role ? undefined : 'is-todo'}>{project.role ?? TODO_TEXT}</dd>
          </div>
          <div>
            <dt>사용 기술</dt>
            <dd>{(project.stack ?? project.tags).join(', ')}</dd>
          </div>
          <div>
            <dt>기여도</dt>
            <dd className={project.contribution ? undefined : 'is-todo'}>
              {project.contribution ?? TODO_TEXT}
            </dd>
          </div>
          {project.examples && project.examples.length > 0 && (
            <div>
              <dt>대표 작업</dt>
              <dd>
                <ul className="modal-examples">
                  {project.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        {project.link && (
          <a
            className="modal-link en-font"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site
            <span aria-hidden="true"> ↗</span>
          </a>
        )}

        {works.length > 0 && (
          <div className="works">
            <h3 className="works-title">
              전체 작업 <span className="works-total">{works.length}건</span>
            </h3>
            {years.map((year) => {
              const yearWorks = works.filter((w) => w.year === year);
              return (
                <div key={year} className="works-year">
                  <h4 className="works-year-title en-font">
                    {year}
                    <span className="works-year-count">{yearWorks.length}</span>
                  </h4>
                  <ul className="works-list">
                    {yearWorks.map((work, i) => (
                      <li key={`${work.year}-${work.month}-${i}`} className="works-item">
                        <span className="works-month en-font">
                          {String(work.month).padStart(2, '0')}
                        </span>
                        {work.link ? (
                          <a
                            className="works-link"
                            href={work.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {work.title}
                            <span aria-hidden="true"> ↗</span>
                          </a>
                        ) : (
                          <span className="works-name">{work.title}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        <a className="detail-back detail-back-bottom" href="#projects">
          <span aria-hidden="true">←</span> 프로젝트 목록으로
        </a>
      </div>
    </section>
  );
}
