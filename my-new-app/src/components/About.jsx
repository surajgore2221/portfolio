import { profile } from "../data";

function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__inner">
        {/* above the fold, so NOT lazy-loaded */}
        <img
          className="about__photo"
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="220"
          height="220"
        />
        <div>
          <p className="eyebrow">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <p className="about__role">{profile.role}</p>
          <p>{profile.tagline}</p>
          {profile.about.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}

export default About;