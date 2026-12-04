import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="intro"
      aria-labelledby="hero-heading"
      className="border-b border-slate-800/80 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-cyan-400">
              REVA University · Bengaluru · B.Tech CSE (AI &amp; ML)
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-50 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold leading-snug text-emerald-400 sm:text-xl text-balance">
              {PROFILE.headline}
            </p>

            <p className="mt-6 max-w-[65ch] text-base leading-[1.7] text-slate-300">
              {PROFILE.bio}
            </p>

            {/* Primary CTAs & Social Icon Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2.5 sm:ml-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Logesh Waran on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#1E293B] text-slate-300 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Logesh Waran on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#1E293B] text-slate-300 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Matching-Height Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#1E293B]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Minimalist dark-slate software engineering workstation displaying neural network diagrams and code"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:min-h-[380px]"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#1E293B] to-slate-900 p-8 text-center">
                  <Terminal className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-slate-100">
                    AI &amp; ML · Backend Systems
                  </p>
                  <p className="text-sm text-slate-400">
                    Software Engineering &amp; Database Architecture
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-xs text-slate-200 tabular-nums">
                  Focus Areas · Python · FastAPI · PostgreSQL · Applied AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
