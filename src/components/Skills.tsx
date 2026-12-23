import { skillGroups } from '../data/skills';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="inner">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">02 · What I use</p>
            <h2 id="skills-title" className="section-title">
              Skills
            </h2>
          </div>
        </Reveal>

        <div className="bento bento-skills">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              className={`bento-cell ${i === 0 ? 'cell-skill-wide' : ''}`}
              delay={i * 80}
            >
              <article className="card card-skill">
                <h3>{group.title}</h3>
                <ul className="chip-list">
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
