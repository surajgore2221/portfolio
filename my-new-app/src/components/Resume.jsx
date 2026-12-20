import { resume } from "../data";

function Resume() {
  return (
    <section id="resume" className="section alt">
      <div className="container">
        <h2 className="section__title">Resume</h2>

        <div className="timeline">
          <h3>Education</h3>
          {resume.education.map((e) => (
            <div className="timeline__item" key={e.title}>
              <h4>{e.title}</h4>
              <span>{e.place} · {e.period}</span>
            </div>
          ))}

          <h3>Experience</h3>
          {resume.experience.map((e) => (
            <div className="timeline__item" key={e.title}>
              <h4>{e.title}</h4>
              <span>{e.place} · {e.period}</span>
              <ul>
                {e.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <p className="resume__download">
          <a className="btn" href={resume.file} download>
            Download Resume (PDF)
          </a>
        </p>
      </div>
    </section>
  );
}

export default Resume;