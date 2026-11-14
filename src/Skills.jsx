import { useState } from "react";
import {
  Briefcase,
  Code2,
  Compass,
  Cpu,
  Database,
  Layout,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";

const FILTER_TABS = [
  { id: "all", label: "All Skills" },
  { id: "software", label: "Software & Mobile" },
  { id: "cloud-ai", label: "Data, Cloud & AI" },
  { id: "platform-tools", label: "Salesforce & Tools" },
  { id: "exploring", label: "Currently Exploring" },
];

const skillCategories = [
  {
    id: "programming",
    group: "software",
    category: "Programming",
    description: "Core languages used across coursework and application prototypes.",
    icon: Code2,
    items: [
      { name: "JavaScript", level: "Hands-on" },
      { name: "TypeScript", level: "Hands-on" },
      { name: "Java", level: "Foundational" },
      { name: "Python", level: "Foundational" },
    ],
  },
  {
    id: "frontend",
    group: "software",
    category: "Frontend",
    description: "Building accessible, responsive web interfaces and component UIs.",
    icon: Layout,
    items: [
      { name: "HTML5", level: "Hands-on" },
      { name: "CSS3", level: "Hands-on" },
      { name: "React.js", level: "Hands-on" },
      { name: "Responsive Web Design", level: "Hands-on" },
    ],
  },
  {
    id: "backend",
    group: "software",
    category: "Backend & APIs",
    description: "Server-side routing and structured data exchange.",
    icon: Server,
    items: [
      { name: "Node.js", level: "Hands-on" },
      { name: "Express.js", level: "Hands-on" },
      { name: "REST API Development", level: "Foundational" },
    ],
  },
  {
    id: "mobile",
    group: "software",
    category: "Mobile Development",
    description: "Cross-platform Android, iOS, and web app prototypes.",
    icon: Smartphone,
    items: [
      { name: "React Native", level: "Hands-on" },
      { name: "Expo", level: "Hands-on" },
    ],
  },
  {
    id: "databases-cloud",
    group: "cloud-ai",
    category: "Databases & Cloud",
    description: "Relational databases, cloud document stores, and cloud basics.",
    icon: Database,
    items: [
      { name: "Firebase", level: "Hands-on" },
      { name: "Firestore", level: "Hands-on" },
      { name: "MySQL", level: "Foundational" },
      { name: "MongoDB", level: "Foundational" },
      { name: "AWS Fundamentals", level: "Foundational" },
      { name: "Google Cloud Fundamentals", level: "Foundational" },
    ],
  },
  {
    id: "ai-emerging",
    group: "cloud-ai",
    category: "AI & Emerging Technologies",
    description: "Hardware sensor systems and exploratory AI/voice workflows.",
    icon: Cpu,
    items: [
      { name: "IoT", level: "Hands-on" },
      { name: "AI Integration", level: "Foundational" },
      { name: "AI Application Development", level: "Foundational" },
      { name: "Voice Interfaces", level: "Foundational" },
    ],
  },
  {
    id: "salesforce",
    group: "platform-tools",
    category: "Salesforce",
    description: "Enterprise CRM platform concepts and component fundamentals.",
    icon: Briefcase,
    items: [
      { name: "Salesforce Platform", level: "Foundational" },
      { name: "Apex", level: "Foundational" },
      { name: "Lightning Web Components", level: "Foundational" },
      { name: "Agentforce", level: "Foundational" },
    ],
  },
  {
    id: "tools",
    group: "platform-tools",
    category: "Developer & Creative Tools",
    description: "Version control, IDEs, UI prototyping, and creative production.",
    icon: Wrench,
    items: [
      { name: "Git", level: "Hands-on" },
      { name: "GitHub", level: "Hands-on" },
      { name: "VS Code", level: "Hands-on" },
      { name: "Figma", level: "Hands-on" },
      { name: "Canva", level: "Hands-on" },
      { name: "Photoshop", level: "Hands-on" },
      { name: "Illustrator", level: "Hands-on" },
      { name: "InDesign", level: "Hands-on" },
      { name: "DaVinci Resolve", level: "Hands-on" },
      { name: "Blender", level: "Hands-on" },
    ],
  },
];

const exploringTopics = [
  "Cybersecurity",
  "Networking",
  "UX Research",
  "Wireframing",
  "Prototyping",
  "Design Systems",
  "Accessibility",
  "Product Design",
];

function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? skillCategories
      : activeFilter === "exploring"
        ? []
        : skillCategories.filter((cat) => cat.group === activeFilter);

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
              Technical &amp; Creative Capabilities
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Organized to distinguish hands-on project experience from
              foundational knowledge and topics I am currently learning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="font-semibold text-blue-600">Hands-on</span>
            <span>Used in built projects</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">Foundational</span>
            <span>Coursework &amp; study</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-500">Exploring</span>
            <span>Currently learning</span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills by category"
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

        {visibleCategories.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((group) => {
              const IconComponent = group.icon;
              const isWide = group.items.length >= 8;
              return (
                <article
                  key={group.id}
                  className={`flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 ${
                    isWide ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {group.category}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <ul
                    className={`mt-4 ${
                      isWide
                        ? "grid grid-cols-1 gap-x-8 divide-y divide-slate-100 sm:grid-cols-2"
                        : "divide-y divide-slate-100"
                    }`}
                  >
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

        {showExploring && (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-600">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Currently Exploring
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Areas I am actively studying and practicing — kept separate
                    from established project skills.
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-medium text-slate-500 whitespace-nowrap">
                Currently learning
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {exploringTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm"
                >
                  <span className="font-medium text-slate-800">{topic}</span>
                  <span className="shrink-0 text-xs text-slate-400">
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
