import { projects } from "../data";

function Projects() {
  return (
    <section id="projects" className="section alt">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <div className="grid">
          {projects.map((p) => (
            <article className="card" key={p.id}>
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                loading="lazy"
                decoding="async"
                width="600"
                height="400"
              />
              <div className="card__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags">
                  {p.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="card__links">
                  <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>
                  <a href={p.code} target="_blank" rel="noreferrer">Source code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;