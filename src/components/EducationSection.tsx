import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400">Academic Background</p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance"
          >
            Education &amp; Continuous Learning
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Primary Academic Card / Timeline */}
          <article className="rounded-2xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#0F172A] text-cyan-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-emerald-400 tabular-nums">
                  {EDUCATION.status} · Expected Graduation: {EDUCATION.graduationYear}
                </p>

                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-slate-50 sm:text-2xl">
                  {EDUCATION.degree}
                </h3>

                <p className="mt-2 text-base font-medium text-slate-200">
                  {EDUCATION.institution}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-700/70 pt-5 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Student SRN</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-slate-100 tabular-nums">
                      {EDUCATION.srn}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Academic Status</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">
                      {EDUCATION.status}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Class Of</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-cyan-400 tabular-nums">
                      {EDUCATION.graduationYear}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Continuous Learning & Certifications Sub-section */}
          <div className="rounded-2xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-slate-50">
                Continuous Learning &amp; Certifications
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-slate-800">
              {EDUCATION.certifications.map((cert) => (
                <li key={cert.title} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-display text-sm font-semibold text-slate-100">
                      {cert.title}
                    </p>
                    <span className="font-mono text-xs font-medium text-cyan-400 shrink-0">
                      {cert.provider}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400 tabular-nums">
                    {cert.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
