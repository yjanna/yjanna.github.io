export const NAV_ITEMS = [
  { id: 'intro', label: 'Intro' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="inner header-inner">
        <p className="header-logo">
          <a href="#intro">
            Yeonju An <span className="header-logo-sub">— Web Publisher</span>
          </a>
        </p>

        <nav className="header-nav" aria-label="주요 섹션">
          <ul>
            {NAV_ITEMS.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'is-active' : undefined}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                >
                  <span className="nav-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
