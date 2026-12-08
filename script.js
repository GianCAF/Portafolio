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
    initials: "SF",
    status: "In development",
    url: "",
  },
  {
    name: "Snake detección de puntos",
    group: "Freelance",
    period: "2026",
    category: "Game + Vision",
    summary:
      "An experimental version of Snake focused on point detection, game logic, and interaction to practice computer vision processing and control.",
    technologies: ["Python", "OpenCV", "Points Detection", "Computer Vision"],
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
    initials: "SM",
    status: "For local execution",
    url: "https://github.com/GianCAF/Snake_Multijugador",
  },
  {
    name: "Clever Cloud",
    group: "Job",
    period: "2026",
    category: "Software Developer",
    summary:
      "Reduced redundant user-slug storage by 66.7% (3 tables to 1) by centralizing identifiers in MySQL and updating dependent PHP APIs, improving data consistency and maintainability." + "\n" + "Restored authentication and reliable deployments across development, QA, and production by tracing stale SFTP targets, obsolete PHP dependencies, database configuration mismatches, and utf8mb4 connection settings." + "\n" + "Expanded account-verification coverage by developing responsive email, WhatsApp, and SMS fallback experiences with Vue.js, PHP, and Twilio-oriented flows, including masked destinations, resend controls, and missing-phone recovery." + "\n" + "Improved email QA and observability by adding environment-aware Mailjet logging, Message ID persistence, global and user-level preference checks, and end-to-end evidence for controlled QA tests." + "\n" + "Strengthened Google and Meta/Facebook login reliability by diagnosing  session compatibility and coordinating fixes in multidiciplinary teams", 
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL", "jQuery", "Bootstrap", "Slim Framework", "REST API", "JSON", "AJAX", "CKEditor", "SweetAlert2"],
    initials: "BG",
    status: "Published",
  },
  {
    name: "Food For Life",
    group: "Job",
    period: "2026",
    category: "Education + Wellness",
    summary:
      "Website for Food For Life Institute, a Mexican study center focused on integrative nutrition, online courses, community, wellness education, and CONOCER-backed certification paths.",
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL", "jQuery", "Bootstrap", "Slim Framework", "REST API", "JSON", "AJAX", "Mailjet", "Stripe", "PayPal", "Mercado Pago", "DataTables", "SweetAlert2"],
    initials: "FF",
    status: "Published",
    url: "https://foodforlifeinstitute.com/",
  },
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

const coreStack = {
  "Frontend": ["JavaScript", "TypeScript", "React", "Vue.js"],
  "Backend & data": ["PHP", "MySQL", "PostgreSQL", "Supabase"],
  "Testing & version control": ["Playwright", "Git & GitHub"],
};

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
        : "";
      const technologies = uniqueTechnologies(project.technologies);

      return `
        <article class="project-card" data-reveal>
          <div class="card-top">
            <span class="project-icon" aria-hidden="true">${project.initials}</span>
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
          ${action ? `<div class="card-actions">${action}</div>` : ""}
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

function renderCoreStack() {
  techCloud.innerHTML = Object.entries(coreStack)
    .map(([name, items]) => `
      <section class="tech-group" data-reveal>
        <h3>${name}</h3>
        <ul class="tech-list">
          ${items.map((tech) => `<li class="tech-chip">${tech}</li>`).join("")}
        </ul>
      </section>
    `)
    .join("");
}

renderProjects();
renderCoreStack();

if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    }
  });

  document.querySelectorAll("[data-reveal], .section-heading, .cv-card, .about-copy")
    .forEach((element) => reveal.observe(element));
}
