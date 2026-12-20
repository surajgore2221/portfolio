import { skills } from "../data";

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section__title">Skills</h2>
        <div className="grid">
          {Object.entries(skills).map(([group, items]) => (
            <div className="skills__group" key={group}>
              <h3>{group}</h3>
              <ul className="tags">
                {items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;