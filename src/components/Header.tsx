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
      <div className="header-pill">
        <a className="header-logo" href="#intro" aria-label="처음으로">
          <span className="logo-mark" aria-hidden="true">
            A
          </span>
          <span className="logo-text">
            Yeonju An<em>Web Publisher</em>
          </span>
        </a>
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
      </div>
    </header>
  );
}
