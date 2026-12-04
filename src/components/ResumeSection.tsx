import { Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE, RESUME_SUMMARY } from '../data/portfolioData';

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">Curriculum Vitae</p>
            <h2
              id="resume-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance"
            >
              Resume Summary
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Open Resume in New Tab</span>
            </a>
          </div>
        </div>

        <article className="mt-10 rounded-2xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8">
          <div className="flex items-center gap-3 border-b border-slate-700/70 pb-5">
            <FileText className="h-5 w-5 text-cyan-400 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold text-slate-50">
                {PROFILE.name} — Software &amp; AI/ML Undergraduate
              </h3>
              <p className="text-sm text-slate-400">
                Structured overview of career objective, education, core stack, and achievements
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Career Objective */}
            <div className="lg:col-span-12">
              <h4 className="text-xs font-semibold tracking-wide text-emerald-400">
                Career Objective
              </h4>
              <p className="mt-2 max-w-[80ch] text-base leading-relaxed text-slate-200">
                {RESUME_SUMMARY.careerObjective}
              </p>
            </div>

            {/* Education & Key Skills */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-cyan-400">
                  Education
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-200 tabular-nums">
                  {RESUME_SUMMARY.educationLine}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-cyan-400">
                  Key Skills
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {RESUME_SUMMARY.keySkillsLine}
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="lg:col-span-6">
              <h4 className="text-xs font-semibold tracking-wide text-cyan-400">
                Achievements &amp; Experience
              </h4>
              <ul className="mt-2 space-y-2.5">
                {RESUME_SUMMARY.achievementsLines.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200 tabular-nums"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
