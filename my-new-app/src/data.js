export const profile = {
  name: "Your Name",
  role: "Frontend Developer",
  tagline: "I build fast, accessible and responsive web apps with React.",
  about: [
    "I'm a developer who enjoys turning ideas into clean, usable interfaces.",
    "I've built projects with React hooks, Context API, REST APIs and responsive CSS.",
  ],
  email: "you@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
  photo: "https://picsum.photos/seed/profile/400/400", // replace with your photo
};

export const projects = [
  {
    id: 1,
    title: "Weather Dashboard",
    description: "Live weather for any city using the Weatherbit API, with request cancellation.",
    tech: ["React", "useEffect", "REST API"],
    image: "https://picsum.photos/seed/weather/600/400",
    demo: "#",
    code: "#",
  },
  {
    id: 2,
    title: "Movie Search",
    description: "Search movies and view full details using the OMDb API.",
    tech: ["React", "OMDb API", "CSS"],
    image: "https://picsum.photos/seed/movies/600/400",
    demo: "#",
    code: "#",
  },
  {
    id: 3,
    title: "Shopping Cart",
    description: "Cart state managed with Context API and useReducer.",
    tech: ["React", "Context", "useReducer"],
    image: "https://picsum.photos/seed/cart/600/400",
    demo: "#",
    code: "#",
  },
  {
    id: 4,
    title: "Recipe Book",
    description: "Add, view and delete recipes, saved in localStorage.",
    tech: ["React", "localStorage"],
    image: "https://picsum.photos/seed/recipes/600/400",
    demo: "#",
    code: "#",
  },
];

export const skills = {
  Frontend: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"],
  "React Concepts": ["Hooks", "Context API", "useReducer", "React Router", "Forms"],
  Tools: ["Git & GitHub", "Vite", "VS Code", "Vercel / Netlify"],
};

export const resume = {
  file: "/resume.pdf",
  education: [
    { title: "Your Degree", place: "Your College", period: "2022 - 2026" },
  ],
  experience: [
    {
      title: "Frontend Intern",
      place: "Company Name",
      period: "Jun 2025 - Aug 2025",
      points: ["Built reusable React components.", "Improved page load time with lazy loading."],
    },
  ],
};