import { profile } from "../data";

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section__title">Contact</h2>
        <div className="contact__inner">
          <div>
            <p>Have a project or opportunity in mind? Send me a message.</p>
            <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              {" · "}
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </p>
          </div>

          {/* Free form backend: create a form at formspree.io and paste its URL here */}
          <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
            <input type="text" name="name" placeholder="Your name" required />
            <input type="email" name="email" placeholder="Your email" required />
            <textarea name="message" rows="5" placeholder="Your message" required />
            <button className="btn" type="submit">Send message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;