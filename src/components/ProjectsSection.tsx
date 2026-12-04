import { useState } from 'react';
import { ArrowUpRight, Check, Cpu, Github, Layers } from 'lucide-react';
import { FEATURED_PROJECT, HACKATHON_HIGHLIGHT } from '../data/portfolioData';

export function ProjectsSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400">Selected Work</p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance"
          >
            Projects &amp; Key Achievements
          </h2>
        </div>

        <div className="mt-10 space-y-8">
          {/* Featured Project Card: Campus Connect */}
          <article className="overflow-hidden rounded-2xl border border-slate-800 bg-[#1E293B]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Project Visual */}
              <div className="relative min-h-[240px] border-b border-slate-800 bg-[#0F172A] lg:col-span-5 lg:border-r lg:border-b-0">
                {!imgError ? (
                  <img
                    src={FEATURED_PROJECT.image}
                    alt="Isometric architecture illustration representing Campus Connect student networking platform"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 p-8 text-center">
                    <Layers className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-slate-100">
                      {FEATURED_PROJECT.title}
                    </p>
                    <p className="text-sm text-slate-400">{FEATURED_PROJECT.category}</p>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <p className="text-sm font-medium text-emerald-400">
                    Featured Project · {FEATURED_PROJECT.category}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                    {FEATURED_PROJECT.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {FEATURED_PROJECT.description}
                  </p>

                  <div className="mt-5 border-y border-slate-700/60 py-4">
                    <p className="text-xs font-semibold tracking-wide text-cyan-400">
                      Role &amp; Contribution
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {FEATURED_PROJECT.role}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                      Key Highlights
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {FEATURED_PROJECT.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-slate-200"
                        >
                          <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                      Tech Stack
                    </h4>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {FEATURED_PROJECT.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-slate-700 bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-medium text-slate-200"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-700/60 pt-5">
                  <a
                    href={FEATURED_PROJECT.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* Highlight Card: Smart India Hackathon 2026 */}
          <article className="rounded-2xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#0F172A] text-emerald-400">
                <Cpu className="h-6 w-6" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-cyan-400">
                  {HACKATHON_HIGHLIGHT.category}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-slate-50 sm:text-2xl">
                  {HACKATHON_HIGHLIGHT.title}
                </h3>
                <p className="mt-3 max-w-[75ch] text-base leading-relaxed text-slate-300">
                  {HACKATHON_HIGHLIGHT.description}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
