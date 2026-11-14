import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const EMAIL = "sivarajapratheep175@gmail.com";

function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-16 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">Contact</p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Let&apos;s Build Something Meaningful.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              I&apos;m open to software engineering internships, collaborative
              technical projects, and opportunities to build useful, reliable
              digital products.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-700"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send an Email
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Email Address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300"
            >
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Email</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                  {EMAIL}
                </p>
              </div>
            </a>

            <a
              href="tel:+94704896719"
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300"
            >
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Phone</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 tabular-nums">
                  +94 70 489 6719
                </p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/sivarajapratheep175/"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300"
            >
              <LinkedInIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">LinkedIn</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                  /in/sivarajapratheep175
                </p>
              </div>
            </a>

            <a
              href="https://github.com/sivarajapratheep175"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300"
            >
              <GitHubIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">GitHub</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                  @sivarajapratheep175
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;