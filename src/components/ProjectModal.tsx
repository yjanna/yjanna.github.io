import { useEffect, useRef } from 'react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const TODO_TEXT = '아직 작성되지 않았습니다. src/data/projects.ts에서 채워주세요.';

/**
 * 프로젝트 상세 모달
 * - 열리면 닫기 버튼으로 포커스 이동, 닫히면 원래 카드로 포커스 복귀
 * - Esc / 배경 클릭으로 닫기, Tab 포커스를 모달 안에 가둠
 * - 열려 있는 동안 배경 스크롤 잠금
 */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="상세 닫기"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {project.image && (
          <div className="modal-image">
            <img src={project.image} alt={project.imageAlt ?? ''} />
          </div>
        )}

        <div className="modal-body">
          <p className="modal-group">
            {project.group} · {project.period}
          </p>
          <h3 id="project-modal-title">{project.title}</h3>

          <ul className="badge-group" aria-label="프로젝트 태그">
            {project.tags.map((tag) => (
              <li key={tag}># {tag}</li>
            ))}
          </ul>

          <dl className="modal-detail">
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
        </div>
      </div>
    </div>
  );
}
