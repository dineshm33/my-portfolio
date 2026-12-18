// ============================================================
// EDIT ONLY THIS FILE to change what your portfolio shows.
// Add a new project / job / post by copying an item and editing it.
// ============================================================
const CONTENT = {
  name: "Your Name",
  role: "Your Role (e.g. Full Stack Developer)",
  tagline: "One line about what you build and who you help.",
  dp: "assets/dp.jpg",            // put your photo in an 'assets' folder with this name
  email: "you@example.com",
  resumeFile: "assets/resume.pdf", // optional: put your resume PDF here
  location: "Guntur, Andhra Pradesh, India",

  links: {
    linkedin: "https://www.linkedin.com/in/your-id",
    github: "https://github.com/your-id",
    // twitter: "https://x.com/your-id",
  },

  about: [
    "Write 2-3 short sentences about who you are and what you do.",
    "Mention what you are learning or looking for next.",
  ],

  skills: {
    "Languages": ["JavaScript", "Python", "SQL"],
    "Frameworks": ["React", "Node.js", "Flask"],
    "Tools": ["Git", "Docker", "Figma"],
  },

  experience: [
    {
      title: "Job Title",
      org: "Company Name",
      period: "Jan 2025 - Present",
      points: ["What you built or improved, with a number if possible.", "Another achievement."],
    },
  ],

  education: [
    { title: "B.Tech in Computer Science", org: "Your College", period: "2021 - 2025" },
  ],

  projects: [
    {
      name: "Project One",
      description: "What it does and the problem it solves.",
      tech: ["React", "Node.js"],
      link: "https://github.com/your-id/project-one",
      demo: "",
    },
    {
      name: "Project Two",
      description: "Short description.",
      tech: ["Python"],
      link: "",
      demo: "",
    },
  ],

  // Future scope: add blog posts, certificates, talks. Leave [] to hide a section.
  blog: [
    // { title: "My first post", date: "2026-12-18", summary: "Short summary.", link: "https://..." },
  ],
  certificates: [
    // { title: "AWS Cloud Practitioner", org: "Amazon", year: "2025", link: "" },
  ],
};
