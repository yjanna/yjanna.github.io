import { skillGroups } from '../data/skills';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="inner">
        <Reveal>
          <div className="section-head">
            <span className="section-num" aria-hidden="true">
              02
            </span>
            <h2 id="skills-title" className="section-title">
              Skills
            </h2>
          </div>
        </Reveal>

        <div className="skill-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 80}>
              <article className="skill-card">
                <h3>{group.title}</h3>
                <ul className="skill-chips">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
