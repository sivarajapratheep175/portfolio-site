import { ExternalLink, Layers, MapPin, ShieldCheck, Sprout } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";

const featuredProjects = [
  {
    title: "GasGuard IoT",
    category: "IoT & Embedded Safety",
    status: "Open Source · Prototype",
    description:
      "An IoT-based smart gas leak detection and automated power cutoff system designed to enhance household and workspace safety by preventing electrical ignition hazards.",
    technologies: ["IoT", "Embedded Systems", "Hardware Integration"],
    githubUrl: "https://github.com/sivarajapratheep175/GasGuard_IoT",
    previewType: "gas",
  },
  {
    title: "Campus Marketplace",
    category: "Web Application",
    status: "Open Source · Web App",
    description:
      "A campus-focused marketplace enabling university students to list, discover, and exchange textbooks, electronics, and everyday essentials within their student community.",
    technologies: ["React", "TypeScript", "Firebase"],
    githubUrl:
      "https://github.com/sivarajapratheep175/campus-marketplace-enhanced-main",
    previewType: "marketplace",
  },
  {
    title: "FarmIntel AI",
    category: "AI & Agriculture",
    status: "Open Source · Web App",
    description:
      "An AI-powered farming assistant delivering crop-health insights and Tamil voice interaction in a unified, farmer-friendly dashboard.",
    technologies: ["JavaScript", "AI Integration", "Voice Recognition"],
    githubUrl: "https://github.com/sivarajapratheep175/farmintel-Ai-app",
    previewType: "farm",
  },
];

const additionalProjects = [
  {
    title: "Safe Walk App",
    category: "Mobile & Safety",
    status: "Open Source · Prototype",
    description:
      "A pedestrian safety application focused on real-time alerts and route guidance for people navigating potentially risky situations.",
    technologies: ["JavaScript", "AI Integration", "Voice Recognition"],
    githubUrl: "https://github.com/sivarajapratheep175/safewalk-app",
    previewType: "walk",
  },
  {
    title: "Link-in-bio Hub",
    category: "Web & Personal Brand",
    status: "Live Site",
    description:
      "A fast, single-page web directory that consolidates social and professional links into one lightweight, accessible landing page.",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://sivarajapratheep175.github.io/PersonalWebPresence/",
    liveLabel: "View Live Site",
    previewType: "links",
  },
  {
    title: "Design Portfolio",
    category: "Visual Design",
    status: "Curated Archive",
    description:
      "A collection of graphic and editorial layout work created with the Adobe Creative Suite — including posters, brand logos, and digital assets.",
    technologies: ["Photoshop", "Illustrator", "InDesign"],
    liveUrl:
      "https://drive.google.com/drive/folders/1eHkSTsvYTT5zWBJ8rifmPmQX0lucWimt?usp=sharing",
    liveLabel: "View Portfolio",
    previewType: "design",
  },
];

function ProjectVisualPreview({ type }) {
  if (type === "gas") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-900 p-6 text-slate-100">
        <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-800/80 p-5">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3 text-xs font-medium text-slate-300">
            <span className="font-mono tracking-wide text-white">GASGUARD MONITOR</span>
            <span className="text-slate-400">RELAY PROTECTION</span>
          </div>
          <div className="flex items-center justify-between py-5">
            <div>
              <p className="text-xs font-medium text-slate-400">Sensor Reading</p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-white">
                0.04 <span className="text-base font-normal text-slate-400">%</span>
              </p>
              <p className="mt-1 text-xs text-blue-400">
                Threshold monitoring &amp; auto-cutoff logic
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-slate-700 pt-3 font-mono text-[11px] text-slate-400">
            <span>MQ-SENSOR MODULE</span>
            <span>POWER RELAY ARMED</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "marketplace") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 p-5">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 text-xs">
            <span className="font-semibold text-slate-900">Campus Marketplace</span>
            <span className="font-mono text-[11px] text-blue-600">Student Listings</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
              <div>
                <p className="font-semibold text-slate-900">CS Textbooks &amp; Notes</p>
                <p className="text-[11px] text-slate-500">Academic Resources</p>
              </div>
              <span className="font-mono font-semibold text-slate-900">$12</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
              <div>
                <p className="font-semibold text-slate-900">Wireless Headphones</p>
                <p className="text-[11px] text-slate-500">Electronics</p>
              </div>
              <span className="font-mono font-semibold text-slate-900">$28</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
              <div>
                <p className="font-semibold text-slate-900">Study Desk Lamp</p>
                <p className="text-[11px] text-slate-500">Room Essentials</p>
              </div>
              <span className="font-mono font-semibold text-slate-900">$16</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "farm") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-900 p-5 text-slate-100">
        <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-800/80 p-4">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Sprout className="h-4 w-4 text-blue-400" aria-hidden="true" />
              FarmIntel AI
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Tamil Voice + AI
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
              <p className="text-[11px] text-slate-400">Crop Analysis</p>
              <p className="mt-1 text-sm font-semibold text-white">
                Health Insights
              </p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
              <p className="text-[11px] text-slate-400">Accessibility</p>
              <p className="mt-1 text-sm font-semibold text-blue-400">
                Voice Assistant
              </p>
            </div>
          </div>
          <div className="mt-3 flex h-8 items-end gap-1.5 border-t border-slate-700 pt-3">
            {[35, 50, 42, 68, 56, 78, 70, 92, 84, 96].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-blue-500/70"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "walk") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 p-5">
        <div className="w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[11px] font-medium text-slate-500">
            <span>Safe Walk</span>
            <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
          </div>
          <div className="relative my-2.5 flex h-20 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
            <div className="h-0.5 w-32 rotate-12 bg-blue-600" />
            <span className="absolute h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow" />
          </div>
          <div className="flex items-center justify-between rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px]">
            <span className="font-semibold text-slate-900">Route Guidance</span>
            <span className="font-medium text-blue-600">Alerts</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "links") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 p-5">
        <div className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
            SP
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-900">
            sivarajapratheep175
          </p>
          <p className="text-[11px] text-slate-500">Web Presence Hub</p>
          <div className="mt-3 space-y-1.5 text-[11px] font-medium">
            <div className="rounded-md border border-slate-200 bg-slate-50 py-1.5 text-slate-700">
              GitHub Profile
            </div>
            <div className="rounded-md bg-blue-600 py-1.5 text-white">
              LinkedIn &amp; Links
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-slate-900 p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-28 w-20 flex-col justify-between rounded-md border border-slate-700 bg-slate-800 p-2.5 text-white">
          <span className="text-[9px] font-semibold tracking-wider text-slate-400">
            LAYOUT
          </span>
          <span className="text-xs font-bold leading-tight">FORM &amp; TYPE</span>
        </div>
        <div className="flex h-32 w-22 -translate-y-1 flex-col justify-between rounded-md bg-blue-600 p-2.5 text-white shadow-md">
          <Layers className="h-4 w-4 text-blue-100" aria-hidden="true" />
          <span className="text-xs font-bold leading-tight">
            VISUAL
            <br />
            SYSTEMS
          </span>
        </div>
        <div className="flex h-28 w-20 flex-col justify-between rounded-md border border-slate-700 bg-white p-2.5 text-slate-900">
          <span className="text-[9px] font-semibold tracking-wider text-slate-500">
            PRINT
          </span>
          <span className="font-serif text-2xl font-bold">Aa</span>
        </div>
      </div>
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          <GitHubIcon className="h-4 w-4" />
          GitHub Repository
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          {project.liveLabel || "Live Demo"}
        </a>
      )}
    </div>
  );
}

function Projects() {
  const [leadProject, ...secondaryFeatured] = featuredProjects;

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
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Practical software, hardware, and design projects built to solve
            real-world problems. Visual previews depict system architecture and
            interface structure.
          </p>
        </div>

        {/* Prominent Top Showcase: Project 1 (Full-width feature) */}
        <article className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="min-h-[240px] border-b border-slate-200 lg:col-span-6 lg:min-h-[300px] lg:border-r lg:border-b-0">
            <ProjectVisualPreview type={leadProject.previewType} />
          </div>

          <div className="flex flex-col p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-semibold text-blue-600">Featured</span>
              <span aria-hidden="true">·</span>
              <span>{leadProject.category}</span>
              <span aria-hidden="true">·</span>
              <span>{leadProject.status}</span>
            </div>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              {leadProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {leadProject.description}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Technologies used"
            >
              {leadProject.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <ProjectLinks project={leadProject} />
          </div>
        </article>

        {/* Prominent Top Showcase: Projects 2 & 3 */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryFeatured.map((project) => (
            <article
              key={project.title}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="h-56 border-b border-slate-200 sm:h-64">
                <ProjectVisualPreview type={project.previewType} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-blue-600">Featured</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </div>

                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label="Technologies used"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        {/* Additional Projects: Projects 4, 5, 6 */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {additionalProjects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
            >
              <div className="h-44 border-b border-slate-200">
                <ProjectVisualPreview type={project.previewType} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label="Technologies used"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
