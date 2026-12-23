import { education, experience, profile, type HistoryItem } from '../data/profile';
import Reveal from './Reveal';

function HistoryCard({ title, items }: { title: string; items: HistoryItem[] }) {
  return (
    <article className="card card-history">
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
    </article>
  );
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="inner">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">04 · About me</p>
            <h2 id="about-title" className="section-title">
              About
            </h2>
          </div>
        </Reveal>

        <div className="bento bento-about">
          <Reveal className="bento-cell cell-about-text">
            <article className="card card-about">
              <p className="about-lead">
                사용자 경험을 먼저 생각하고,
                <br />
                <span className="grad-text">디자인을 화면으로 정확히</span> 옮깁니다.
              </p>
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 20)} className="about-para">
                  {paragraph}
                </p>
              ))}
            </article>
          </Reveal>

          <Reveal className="bento-cell cell-about-visual" delay={100}>
            <figure className="card card-visual">
              <img src={profile.aboutImage} alt={profile.aboutImageAlt} loading="lazy" />
              <figcaption>
                {profile.nameEn} · {profile.roleEn}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="bento-cell cell-history" delay={160}>
            <HistoryCard title="Experience" items={experience} />
          </Reveal>

          <Reveal className="bento-cell cell-history" delay={220}>
            <HistoryCard title="Education" items={education} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
