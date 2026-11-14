import { Briefcase, GraduationCap } from "lucide-react";

const courseworkFocus = [
  "Software Development & Engineering",
  "Algorithms & Problem-Solving",
  "Database Systems",
  "Web Technologies",
  "Artificial Intelligence",
  "Cybersecurity & Emerging Technologies",
];

const languages = ["English", "Tamil", "Sinhala"];

function Education() {
  return (
    <section id="education" className="scroll-mt-16 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">
              Education &amp; Experience
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Academic Background &amp; Work History
            </h2>
          </div>

          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">Languages:</span>{" "}
            {languages.join(" · ")}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {/* University of Jaffna */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Undergraduate Degree
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                    University of Jaffna
                  </h3>
                  <p className="mt-1 text-base font-medium text-blue-600">
                    BSc Computer Science General Degree
                  </p>
                </div>
              </div>

              <div className="text-sm text-slate-600 md:text-right">
                <p className="font-semibold text-slate-900 tabular-nums">
                  Nov 2024 – 2028
                </p>
                <p className="mt-0.5 text-slate-500">Jaffna, Sri Lanka</p>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-6">
              <p className="text-sm font-semibold text-slate-900">
                Core Academic Focus
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {courseworkFocus.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Secondary Education */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Secondary Education
                  </p>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
                    Methodist Central College
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    Studied Mathematics
                  </p>
                </div>
                <span className="shrink-0 text-sm font-medium text-slate-500 tabular-nums">
                  Jan 2020 – Feb 2023
                </span>
              </div>
            </div>

            {/* Part-Time Employment */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Part-Time Employment
                      </p>
                      <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900">
                        Advertisement &amp; News Support Assistant
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-blue-600">
                        Thamilkural Newspaper, Jaffna
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-medium text-slate-500 tabular-nums">
                      Dec 2025 – Sep 2026
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                    <li>
                      • Collected customer advertisements, prepared bills,
                      maintained records, and edited advertisement and news
                      content.
                    </li>
                    <li>
                      • Assisted the editorial team with print preparation and
                      ensured published materials were accurate and clear.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
