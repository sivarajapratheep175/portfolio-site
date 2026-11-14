import { useState } from "react";
import {
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Film,
  Layout,
  Palette,
  PenTool,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";

const FILTER_TABS = [
  { id: "all", label: "All Skills" },
  { id: "engineering", label: "Engineering" },
  { id: "cloud-ai", label: "Cloud & AI" },
  { id: "design", label: "Design & Creative" },
  { id: "exploring", label: "Currently Exploring" },
];

const establishedCategories = [
  {
    id: "programming",
    group: "engineering",
    category: "Programming Languages",
    icon: Code2,
    items: [
      { name: "Java", level: "Hands-on" },
      { name: "JavaScript", level: "Hands-on" },
      { name: "TypeScript", level: "Hands-on" },
      { name: "Python", level: "Familiar" },
    ],
  },
  {
    id: "frontend",
    group: "engineering",
    category: "Frontend Development",
    icon: Layout,
    items: [
      { name: "HTML5", level: "Hands-on" },
      { name: "CSS3", level: "Hands-on" },
      { name: "React.js", level: "Hands-on" },
      { name: "Responsive Web Design", level: "Hands-on" },
    ],
  },
  {
    id: "mobile",
    group: "engineering",
    category: "Mobile App Development",
    icon: Smartphone,
    items: [
      { name: "React Native", level: "Familiar" },
      { name: "Expo", level: "Familiar" },
    ],
  },
  {
    id: "backend",
    group: "engineering",
    category: "Backend Development",
    icon: Server,
    items: [
      { name: "Node.js", level: "Familiar" },
      { name: "Express.js", level: "Familiar" },
      { name: "REST API Development", level: "Familiar" },
    ],
  },
  {
    id: "databases",
    group: "engineering",
    category: "Databases",
    icon: Database,
    items: [
      { name: "Firebase Firestore", level: "Hands-on" },
      { name: "MySQL", level: "Familiar" },
      { name: "MongoDB", level: "Familiar" },
    ],
  },
  {
    id: "cloud",
    group: "cloud-ai",
    category: "Cloud & Platforms",
    icon: Cloud,
    items: [
      { name: "Firebase", level: "Hands-on" },
      { name: "AWS Fundamentals", level: "Familiar" },
      { name: "Google Cloud Fundamentals", level: "Familiar" },
    ],
  },
  {
    id: "ai",
    group: "cloud-ai",
    category: "AI & Emerging Technologies",
    icon: Cpu,
    items: [
      { name: "AI Integration", level: "Hands-on" },
      { name: "AI-powered Application Development", level: "Hands-on" },
      { name: "Voice Interfaces", level: "Hands-on" },
      { name: "AI-assisted Development", level: "Hands-on" },
    ],
  },
  {
    id: "tools",
    group: "engineering",
    category: "Development Tools",
    icon: Wrench,
    items: [
      { name: "Git", level: "Hands-on" },
      { name: "GitHub", level: "Hands-on" },
      { name: "Visual Studio Code", level: "Hands-on" },
    ],
  },
  {
    id: "uiux",
    group: "design",
    category: "UI/UX & Design",
    icon: PenTool,
    items: [
      { name: "Figma", level: "Hands-on" },
      { name: "UI Design", level: "Hands-on" },
      { name: "Canva", level: "Hands-on" },
    ],
  },
  {
    id: "graphic-design",
    group: "design",
    category: "Graphic Design",
    icon: Palette,
    items: [
      { name: "Adobe Photoshop", level: "Hands-on" },
      { name: "Adobe Illustrator", level: "Hands-on" },
      { name: "Adobe InDesign", level: "Hands-on" },
    ],
  },
  {
    id: "multimedia",
    group: "design",
    category: "Multimedia & 3D",
    icon: Film,
    items: [
      { name: "DaVinci Resolve", level: "Hands-on" },
      { name: "Blender", level: "Hands-on" },
    ],
  },
];

const exploringSkills = [
  "Cybersecurity Fundamentals",
  "Computer Networking",
  "Cloud Computing",
  "UX Research",
  "Wireframing",
  "Prototyping",
  "Figma Auto Layout",
  "Components and Variants",
  "Design Systems",
  "Accessibility",
  "Product Design",
];

function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? establishedCategories
      : activeFilter === "exploring"
        ? []
        : establishedCategories.filter((cat) => cat.group === activeFilter);

  const showExploring = activeFilter === "all" || activeFilter === "exploring";

  return (
    <section id="skills" className="scroll-mt-16 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">
              Skills &amp; Toolkit
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Technical capabilities across engineering, cloud, AI, and design.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Structured to distinguish hands-on project experience from
              foundational familiarity and areas I am currently exploring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="font-semibold text-blue-600">Hands-on</span>
            <span>Built in projects</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">Familiar</span>
            <span>Working &amp; foundational knowledge</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-500">Exploring</span>
            <span>Actively learning</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by discipline"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5 sm:inline-flex"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:text-sm ${
                  isSelected
                    ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Established Technical & Creative Skills Grid */}
        {visibleCategories.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((group) => {
              const IconComponent = group.icon;
              return (
                <article
                  key={group.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="mt-4 divide-y divide-slate-100">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm"
                      >
                        <span className="font-medium text-slate-800">
                          {skill.name}
                        </span>
                        <span
                          className={`shrink-0 text-xs whitespace-nowrap ${
                            skill.level === "Hands-on"
                              ? "font-semibold text-blue-600"
                              : "font-medium text-slate-500"
                          }`}
                        >
                          {skill.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}

        {/* Separate Section: Currently Exploring */}
        {showExploring && (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-600">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Currently Exploring
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Core infrastructure, security, and product design concepts I
                    am actively learning — kept distinct from established
                    project experience.
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-xs font-medium text-slate-500 whitespace-nowrap">
                {exploringSkills.length} active topics
              </span>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {exploringSkills.map((topic) => (
                <li
                  key={topic}
                  className="flex min-h-[44px] items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm transition-colors hover:border-slate-300"
                >
                  <span className="font-medium text-slate-800">{topic}</span>
                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    Exploring
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;
