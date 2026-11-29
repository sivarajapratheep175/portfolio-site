import { useState } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import profilePic from "./assets/ProfilePic.jpeg";

function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="scroll-mt-16 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-slate-500">
            University of Jaffna · Sri Lanka
          </p>

          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Sivaraja Pratheep
          </h1>

          <p className="mt-4 text-base font-semibold text-blue-600 sm:text-lg">
            Computer Science Undergraduate | Software Development | AI &amp;
            Emerging Technologies
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            I&apos;m a Computer Science undergraduate at the University of
            Jaffna, passionate about software development, artificial
            intelligence and emerging technologies. I enjoy solving real-world
            problems and building practical digital solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-700"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/assets/aistudio/SivarajaPratheep__2__5970178c.pdf"
              download="Sivaraja_Pratheep_CV.pdf"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 whitespace-nowrap transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6"
            aria-label="Professional social links"
          >
            <a
              href="https://github.com/sivarajapratheep175"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sivarajapratheep175/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="mailto:sivarajapratheep175@gmail.com"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm lg:max-w-none">
            {imageError ? (
              <div className="flex aspect-[4/4.3] w-full flex-col items-center justify-center bg-slate-100 p-8 text-center">
                <span className="text-3xl font-bold tracking-tight text-slate-900">
                  SP
                </span>
                <span className="mt-2 text-sm text-slate-600">
                  Sivaraja Pratheep
                </span>
              </div>
            ) : (
              <img
                src={profilePic}
                alt="Portrait of Sivaraja Pratheep, Computer Science Undergraduate"
                width="640"
                height="688"
                decoding="async"
                onError={() => setImageError(true)}
                className="aspect-[4/4.3] w-full object-cover object-top"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
