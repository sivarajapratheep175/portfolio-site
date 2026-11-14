import { Award, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const verifiedProfiles = [
  {
    title: "LinkedIn Certifications & Academic Updates",
    description:
      "View verified licenses, course completions, and official credential records directly on LinkedIn.",
    href: "https://www.linkedin.com/in/sivarajapratheep175/details/certifications/",
    linkLabel: "View LinkedIn Credentials",
    icon: "linkedin",
  },
  {
    title: "GitHub Repositories & Project Contributions",
    description:
      "Inspect source code, documentation, and commit history across my software, AI, and IoT projects.",
    href: "https://github.com/sivarajapratheep175?tab=repositories",
    linkLabel: "Explore GitHub Repositories",
    icon: "github",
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
          <p className="text-sm font-semibold text-blue-600">Credentials</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Verified certificates, academic records, and technical milestones
            are maintained on my official LinkedIn and GitHub profiles, and
            copies are available upon request.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {verifiedProfiles.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                {item.icon === "linkedin" ? (
                  <LinkedInIcon className="h-5 w-5" />
                ) : item.icon === "github" ? (
                  <GitHubIcon className="h-5 w-5" />
                ) : (
                  <Award className="h-5 w-5" aria-hidden="true" />
                )}
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex min-h-[40px] items-center gap-1.5 pt-5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
              >
                {item.linkLabel}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
