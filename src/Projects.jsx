import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";

const projects = [
  {
    title: "GasGuard IoT",
    category: "IoT & Embedded Systems",
    status: "Prototype · University Group Project",
    featured: true,
    description:
      "Second-year University of Jaffna group project (CSC211S2): an ESP32-based LPG leak, flame, and temperature monitoring prototype that sounds a local buzzer/LED alarm, activates an exhaust fan, closes the gas valve via servo motor, and sends alerts to a Blynk dashboard.",
    architecture: ["MQ-5, Flame & Temp Sensors", "ESP32 (C++)", "Servo Valve & Blynk"],
    technologies: ["ESP32", "C++ (Arduino)", "IoT", "Blynk", "Hardware Integration"],
    githubUrl: "https://github.com/sivarajapratheep175/GasGuard_IoT",
  },
  {
    title: "Campus Marketplace",
    category: "Cross-Platform Mobile & Web",
    status: "Prototype · Cross-Platform",
    featured: true,
    description:
      "A campus marketplace application enabling students to browse, list, and manage second-hand items across Web, Android, and iOS. Supports Firebase Authentication, Cloud Firestore listings, and Firebase Storage, with demo listings fallback when unconfigured.",
    architecture: ["Expo Router & UI", "Firebase Auth", "Cloud Firestore & Storage"],
    technologies: ["React Native", "Expo", "TypeScript", "Firebase", "Firestore"],
    githubUrl:
      "https://github.com/sivarajapratheep175/campus-marketplace-enhanced-main",
    demoUrl: "https://youtu.be/L65R6h64nUU",
    demoLabel: "Demo Video",
    isVideoDemo: true,
  },
  {
    title: "GameHub",
    category: "Cross-Platform Gaming App",
    status: "Prototype · Mobile & Web",
    featured: true,
    description:
      "An ad-free cross-platform gaming application bundling multiple mini-games (including Chess, TicTacToe, Carrom, Ludo, and Sudoku), player profiles, and 2-player room synchronization powered by Expo, React Native, TypeScript, and Firebase.",
    architecture: ["Expo SDK 58", "Game State Logic", "Firestore Room Sync"],
    technologies: ["React Native", "Expo", "TypeScript", "Firebase", "Firestore"],
    githubUrl: "https://github.com/sivarajapratheep175/GameHub",
  },
  {
    title: "SPLANJOX Web Platform",
    category: "Full-Stack Web",
    status: "Completed · Live Site",
    featured: false,
    description:
      "A modern web application built with React.js, Tailwind CSS, and Vite backed by an Express.js Node server, deployed live on Vercel.",
    technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js"],
    githubUrl: "https://github.com/sivarajapratheep175/SPLANJOX",
    demoUrl: "https://splanjox.vercel.app",
    demoLabel: "Live Site",
  },
  {
    title: "Link-in-bio Hub",
    category: "Personal Web Presence",
    status: "Completed · Live Site",
    featured: false,
    description:
      "A lightweight, responsive single-page web directory consolidating social, academic, and developer links into a fast static landing page.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    githubUrl: "https://github.com/sivarajapratheep175/PersonalWebPresence",
    demoUrl: "https://sivarajapratheep175.github.io/PersonalWebPresence/",
    demoLabel: "Live Site",
  },
  {
    title: "Design Portfolio",
    category: "Visual & Editorial Design",
    status: "Completed · Archive",
    featured: false,
    description:
      "A curated collection of posters, brand logos, print layouts, and digital graphics created with the Adobe Creative Suite.",
    technologies: ["Photoshop", "Illustrator", "InDesign"],
    demoUrl:
      "https://drive.google.com/drive/folders/1eHkSTsvYTT5zWBJ8rifmPmQX0lucWimt?usp=sharing",
    demoLabel: "View Portfolio",
  },
];

function ProjectActionLinks({ project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-slate-100 pt-4">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-slate-800 transition-colors hover:text-blue-600"
        >
          <GitHubIcon className="h-4 w-4" />
          GitHub
        </a>
      )}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          {project.isVideoDemo ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {project.demoLabel}
        </a>
      )}
    </div>
  );
}

function Projects() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">Projects</p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Selected Work &amp; Prototypes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Verified repositories and deployed sites across IoT, cross-platform
            apps, full-stack web development, and graphic design.
          </p>
        </div>

        {/* Featured Projects (Prominent Top Tier) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-blue-600">
                  {project.status}
                </span>
                <span className="text-slate-500">{project.category}</span>
              </div>

              <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>

              {/* Honest architectural flow — zero simulated live data */}
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3">
                <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                  System Flow
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-800">
                  {project.architecture.map((step, index) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span>{step}</span>
                      {index < project.architecture.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
                {project.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <ProjectActionLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        {/* Completed Web & Design Projects */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondary.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-700">
                  {project.status}
                </span>
                <span className="text-slate-500">{project.category}</span>
              </div>

              <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
                {project.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <ProjectActionLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
