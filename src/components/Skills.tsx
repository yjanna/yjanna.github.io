import { skillGroups } from '../data/skills';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="inner">
        <Reveal>
          <h2 id="skills-title" className="section-title en-font">
            Skills
          </h2>
        </Reveal>

        <div className="skill-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 80}>
              <article className="skill-card">
                <h3 className="en-font">{group.title}</h3>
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
