import type { Theme } from '../hooks/useTheme';

export const NAV_ITEMS = [
  { id: 'intro', label: 'Intro' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
}

export default function Header({ theme, onToggleTheme, activeSection }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="site-header">
      <div className="inner header-inner">
        <p className="header-logo en-font">
          <a href="#intro">Anna's Portfolio</a>
        </p>

        <nav className="header-nav" aria-label="주요 섹션">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'is-active' : undefined}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-pressed={!isDark}
          aria-label={isDark ? '밝은 모드로 전환' : '다크 모드로 전환'}
          title={isDark ? '밝은 모드로 전환' : '다크 모드로 전환'}
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {isDark ? (
              // 해 아이콘 (밝은 모드로)
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              // 달 아이콘 (다크 모드로)
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </span>
          <span className="theme-toggle-label">{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}
