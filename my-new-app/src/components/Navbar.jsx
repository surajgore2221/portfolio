import { useState } from "react";
import { profile } from "../data";

const links = ["about", "projects", "skills", "resume", "contact"];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#about" className="navbar__logo">{profile.name}</a>

        <button
          className="navbar__toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>

        <nav className={`navbar__links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>
              {link[0].toUpperCase() + link.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;