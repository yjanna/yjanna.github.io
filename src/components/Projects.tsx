import { useMemo, useState } from 'react';
import { getGroups, getTagFilters, projects, type Project } from '../data/projects';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';

const ALL = '전체';

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  return (
    <li className="project-card" style={{ animationDelay: `${Math.min(index, 11) * 45}ms` }}>
      <button
        type="button"
        className="project-card-button"
        onClick={() => onSelect(project)}
        aria-haspopup="dialog"
        aria-label={`${project.title} 상세 보기`}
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
        <span className="project-period">{project.period}</span>
        {project.link && (
          <span className="project-more" aria-hidden="true">
            ↗
          </span>
        )}
      </button>
    </li>
  );
}

export default function Projects() {
  const [activeTag, setActiveTag] = useState<string>(ALL);
  const [selected, setSelected] = useState<Project | null>(null);

  // 필터 버튼은 데이터에서 자동 생성됩니다. 새 태그를 넣으면 버튼이 늘어납니다.
  const filters = useMemo(() => getTagFilters(), []);
  const groups = useMemo(() => getGroups(), []);

  const visible = useMemo(
    () => (activeTag === ALL ? projects : projects.filter((p) => p.tags.includes(activeTag))),
    [activeTag],
  );

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="inner">
        <Reveal>
          <h2 id="projects-title" className="section-title en-font">
            Projects
          </h2>
        </Reveal>

        <div className="filter-bar" role="group" aria-label="프로젝트 태그 필터">
          <button
            type="button"
            className={activeTag === ALL ? 'is-active' : undefined}
            aria-pressed={activeTag === ALL}
            onClick={() => setActiveTag(ALL)}
          >
            {ALL} <span className="filter-count">{projects.length}</span>
          </button>
          {filters.map(({ tag, count }) => (
            <button
              key={tag}
              type="button"
              className={activeTag === tag ? 'is-active' : undefined}
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(tag)}
            >
              {tag} <span className="filter-count">{count}</span>
            </button>
          ))}
        </div>

        <p className="filter-result" aria-live="polite">
          {activeTag === ALL
            ? `전체 ${visible.length}개 프로젝트`
            : `${activeTag} 태그 프로젝트 ${visible.length}개`}
        </p>

        {groups.map((group) => {
          const groupProjects = visible.filter((p) => p.group === group);
          if (groupProjects.length === 0) return null;
          return (
            <div key={group} className="project-group">
              <h3 className="project-group-title">
                {group}
                <span className="project-group-count">{groupProjects.length}</span>
              </h3>
              {/* key에 activeTag를 넣어 필터가 바뀔 때 카드 등장 애니메이션이 다시 실행됩니다. */}
              <ul className="project-grid" key={activeTag}>
                {groupProjects.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    onSelect={setSelected}
                  />
                ))}
              </ul>
            </div>
          );
        })}

        {visible.length === 0 && <p className="filter-empty">해당 태그의 프로젝트가 없습니다.</p>}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
