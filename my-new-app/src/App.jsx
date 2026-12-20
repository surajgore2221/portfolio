import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import { profile } from "./data";
import "./App.css";

// Lazy-loaded sections: each becomes its own JS chunk
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />
      <main>
        <About />
        <Suspense fallback={<p className="loading">Loading...</p>}>
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}. Built with React.
      </footer>
    </>
  );
}

export default App;