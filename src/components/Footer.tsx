import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:px-8">
        <p className="tabular-nums">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-cyan-400"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-400"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
