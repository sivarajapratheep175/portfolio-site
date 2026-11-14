import { Code2, Cpu, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const technicalAchievements = [
  {
    title: "IoT Hardware & Safety Prototyping (CSC211S2)",
    context: "University of Jaffna · Group Project",
    description:
      "Collaborated on GasGuard IoT, integrating ESP32 C++ firmware with MQ-5 gas, flame, and temperature sensors, automated servo valve shut-off, and Blynk dashboard monitoring.",
    href: "https://github.com/sivarajapratheep175/GasGuard_IoT",
    linkLabel: "View GasGuard IoT",
    icon: "iot",
  },
  {
    title: "Cross-Platform App & Web Engineering",
    context: "GitHub Public Repositories",
    description:
      "Built cross-platform React Native (Expo) and TypeScript prototypes with Firebase Authentication and Cloud Firestore, alongside deployed React.js and static web projects.",
    href: "https://github.com/sivarajapratheep175?tab=repositories",
    linkLabel: "View Repositories",
    icon: "code",
  },
  {
    title: "Verified Profile & Credential Updates",
    context: "LinkedIn Profile",
    description:
      "Coursework updates, technical milestones, and verified certificates are maintained on LinkedIn as credentials are issued.",
    href: "https://www.linkedin.com/in/sivarajapratheep175/",
    linkLabel: "View LinkedIn Profile",
    icon: "linkedin",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-16 border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">
            Learning &amp; Milestones
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Learning &amp; Technical Achievements
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Practical project milestones and verifiable engineering work. Any
            formal certificates will be listed here with issuer and credential
            links once available.
          </p>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {technicalAchievements.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                  {item.icon === "linkedin" ? (
                    <LinkedInIcon className="h-4 w-4" />
                  ) : item.icon === "iot" ? (
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  ) : item.icon === "code" ? (
                    <GitHubIcon className="h-4 w-4" />
                  ) : (
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {item.context}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 whitespace-nowrap transition-colors hover:text-blue-700"
              >
                {item.linkLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
