import { education, experience, profile, type HistoryItem } from '../data/profile';
import Reveal from './Reveal';

function HistoryList({ title, items }: { title: string; items: HistoryItem[] }) {
  return (
    <div className="history">
      <h3 className="en-font">{title}</h3>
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
          <h2 id="about-title" className="section-title en-font">
            About
          </h2>
          <p className="about-lead en-font">Hi, This is {profile.nickname}</p>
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
