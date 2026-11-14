const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-8">
        <p>© {CURRENT_YEAR} Sivaraja Pratheep. All rights reserved.</p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#home"
            className="transition-colors hover:text-slate-900"
          >
            Top
          </a>
          <a
            href="https://github.com/sivarajapratheep175"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-slate-900"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sivarajapratheep175/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-slate-900"
          >
            LinkedIn
          </a>
          <a
            href="mailto:sivarajapratheep175@gmail.com"
            className="transition-colors hover:text-slate-900"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
