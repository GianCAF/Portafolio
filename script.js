const projects = [
  {
    name: "SC-Manager",
    group: "Freelance",
    period: "2026",
    category: "Management",
    summary:
      "A system designed to manage information, processes, and resources from a centralized interface for easy tracking and control.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Row Level Security (RLS)",
      "Cloudflare",
      "Playwright",
      "ESLint",
      "Git",
      "GitHub",
    ],
    accent: "#355f9f",
    initials: "SC",
    status: "Confidential",
    url: "",
  },
  {
    name: "SmileFlow",
    group: "Freelance",
    period: "2026",
    category: "Health + Management",
    summary:
      "An application designed to organize workflows, tracking, and management within an environment related to dental services.",
    technologies: ["Web app", "Frontend", "Backend", "Management", "UX", "JavaScript", "React", "Firebase"],
    accent: "#6d5fb8",
    initials: "SF",
    status: "In development",
    url: "",
  },
  {
    name: "Snake deteccion de puntos",
    group: "Freelance",
    period: "2026",
    category: "Game + Vision",
    summary:
      "An experimental version of Snake focused on point detection, game logic, and interaction to practice computer vision processing and control.",
    technologies: ["Python", "OpenCV", "Points Detection", "Computer Vision"],
    accent: "#b64d7a",
    initials: "SD",
    status: "For local execution",
    url: "https://github.com/GianCAF/Snake_Deteccion_Puntos",
  },
  {
    name: "Snake multijugador",
    group: "Freelance",
    period: "2026",
    category: "Game",
    summary:
      "A multiplayer adaptation of Snake featuring competitive mechanics, player controls, and board logic for shared matches.",
    technologies: ["JavaScript", "Game Logic", "Multiplayer", "Canvas"],
    accent: "#27745f",
    initials: "SM",
    status: "For local execution",
    url: "https://github.com/GianCAF/Snake_Multijugador",
  },
  {
    name: "Blogui",
    group: "Job",
    period: "2026",
    category: "Social platform + Content",
    summary:
      "A microblogging platform that connects writers with readers, enabling users to publish posts, discover authors, browse tags, search content, and share bloguis across social channels.",
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL", "jQuery", "Bootstrap", "Slim Framework", "REST API", "JSON", "AJAX", "CKEditor", "SweetAlert2"],
    accent: "#d85c4a",
    initials: "BG",
    status: "Published",
    url: "https://blogui.com/inicio",
  },
  {
    name: "Food For Life",
    group: "Job",
    period: "2026",
    category: "Education + Wellness",
    summary:
      "Website for Food For Life Institute, a Mexican study center focused on integrative nutrition, online courses, community, wellness education, and CONOCER-backed certification paths.",
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL", "jQuery", "Bootstrap", "Slim Framework", "REST API", "JSON", "AJAX", "Mailjet", "Stripe", "PayPal", "Mercado Pago", "DataTables", "SweetAlert2"],
    accent: "#1f7a8c",
    initials: "FF",
    status: "Published",
    url: "https://foodforlifeinstitute.com/",
  },
];

const extraTechnologies = [
  "Python",
  "React",
  "Vite",
  "C",
  "C++",
  "HTML",
  "CSS",
  "JavaScript",
  "Java",
  "TypeScript",
  "PHP",
  "FastAPI",
  "Uvicorn",
  "Vercel",
  "Git",
  "GitHub",
  "Vue",
  "Firebase",
  "Firestore",
  "Supabase",
  "PostgreSQL",
  "Supabase Auth",
  "Row Level Security (RLS)",
  "MySQL",
  "SQL Server",
  "REST API",
  "JSON",
  "AJAX",
  "jQuery",
  "Bootstrap",
  "Slim Framework",
  "CKEditor",
  "SweetAlert2",
  "DataTables",
  "Mailjet",
  "Stripe",
  "PayPal",
  "Mercado Pago",
  "React Router",
  "Tailwind CSS",
  "Cloudflare",
  "Playwright",
  "ESLint",
  "ESP32",
  "ESP32-C6",
  "ESP LilyGO",
  "MQTT",
  "Node-RED",
  "n8n",
  "Sensors",
  "Data Analysis",
  "Pandas",
  "NumPy",
  "Chart.js",
  "Hetzner",
];

const technologyAliases = new Map([
  ["css3", "CSS"],
  ["html5", "HTML"],
  ["js", "JavaScript"],
  ["javascript", "JavaScript"],
  ["node red", "Node-RED"],
  ["node-red", "Node-RED"],
  ["opencv", "OpenCV"],
  ["postgresql", "PostgreSQL"],
  ["tailwind css", "Tailwind CSS"],
  ["typescript", "TypeScript"],
  ["row level security", "Row Level Security (RLS)"],
  ["row level security (rls)", "Row Level Security (RLS)"],
]);

const freelanceProjectGrid = document.querySelector("#freelanceProjectGrid");
const jobProjectGrid = document.querySelector("#jobProjectGrid");
const techCloud = document.querySelector("#techCloud");

function normalizeTechnologyName(tech) {
  const cleaned = tech.replace(/\.$/, "").trim();
  const key = cleaned.toLowerCase();
  return technologyAliases.get(key) || cleaned;
}

function expandTechnologyEntries(technologies) {
  return technologies
    .flatMap((tech) => String(tech).split(/,|\sy\s/gi))
    .map(normalizeTechnologyName)
    .filter(Boolean);
}

function uniqueTechnologies(technologies) {
  const unique = new Map();
  expandTechnologyEntries(technologies).forEach((tech) => {
    unique.set(tech.toLowerCase(), tech);
  });
  return [...unique.values()];
}

function renderProjectCards(projectList) {
  return projectList
    .map((project) => {
      const isReady = Boolean(project.url);
      const action = isReady
        ? `<a class="button project-link ready" href="${project.url}" target="_blank" rel="noreferrer">Open project</a>`
        : `<button class="button project-link" type="button" disabled>${project.status}</button>`;
      const technologies = uniqueTechnologies(project.technologies);

      return `
        <article class="project-card">
          <div class="card-top">
            <span class="project-icon" style="background:${project.accent}">${project.initials}</span>
            <span class="status-pill">${project.status}</span>
          </div>
          <h3>${project.name}</h3>
          <p class="project-summary">${project.summary}</p>
          <ul class="project-meta">
            <li><strong>Timeline</strong><span>${project.period}</span></li>
            <li><strong>Area</strong><span>${project.category}</span></li>
          </ul>
          <div class="tag-list" aria-label="${project.name} technologies">
            ${technologies.map((tech) => `<span class="tag">${tech}</span>`).join("")}
          </div>
          <div class="card-actions">${action}</div>
        </article>
      `;
    })
    .join("");
}

function renderProjects() {
  freelanceProjectGrid.innerHTML = renderProjectCards(
    projects.filter((project) => project.group === "Freelance"),
  );
  jobProjectGrid.innerHTML = renderProjectCards(
    projects.filter((project) => project.group === "Job"),
  );
}

function renderTechCloud() {
  const techs = uniqueTechnologies([
    ...projects.flatMap((project) => project.technologies),
    ...extraTechnologies,
  ]).sort((a, b) => a.localeCompare(b, "en"));

  techCloud.innerHTML = techs.map((tech) => `<span class="tech-chip">${tech}</span>`).join("");
}

renderProjects();
renderTechCloud();
