import { education, experience, profile, type HistoryItem } from '../data/profile';
import Reveal from './Reveal';

function HistoryList({ title, items }: { title: string; items: HistoryItem[] }) {
  return (
    <div className="history">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={`${item.title}-${item.period}`}>
            <div>
              <p className="history-title">{item.title}</p>
              <p className="history-desc">{item.description}</p>
            </div>
            <span className="history-period">{item.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="inner">
        <Reveal>
          <div className="section-head">
            <span className="section-num" aria-hidden="true">
              04
            </span>
            <h2 id="about-title" className="section-title">
              About
            </h2>
          </div>
          <p className="about-lead">화면을 그리는 퍼블리셔, {profile.nameKo}입니다.</p>
        </Reveal>

        <div className="about-layout">
          <Reveal>
            <div className="about-text">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 20)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <figure className="about-visual">
              <img src={profile.aboutImage} alt={profile.aboutImageAlt} loading="lazy" />
            </figure>
          </Reveal>
        </div>

        <Reveal>
          <div className="history-grid">
            <HistoryList title="Experience" items={experience} />
            <HistoryList title="Education" items={education} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
