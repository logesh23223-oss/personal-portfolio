import { Code2, Database, Globe, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { ComponentType } from 'react';

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  languages: Code2,
  'web-app': Globe,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400">Technical Capabilities</p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance"
          >
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Core languages, application frameworks, backend APIs, relational databases, and developer tooling.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const isBottomRow = index >= 3;
            return (
              <article
                key={category.id}
                className={`flex flex-col rounded-2xl border border-slate-800 bg-[#1E293B] p-6 transition-colors duration-150 hover:border-slate-700 ${
                  isBottomRow ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div className="flex items-center gap-3 border-b border-slate-700/60 pb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#0F172A] text-cyan-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-50">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={`${category.id}-${skill}`}
                      className="inline-flex items-center rounded-lg border border-slate-700/70 bg-[#0F172A]/70 px-3.5 py-2 text-sm font-medium text-slate-200 whitespace-nowrap"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
