import { Code2, Cpu, GraduationCap, Layers, Terminal, Wrench } from 'lucide-react';
import { EDUCATION, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  languages: Terminal,
  web: Code2,
  frameworks: Layers,
  tools: Wrench,
  concepts: Cpu,
};

export default function EducationAndSkills() {
  return (
    <>
      <section id="about" className="reveal-section border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-sky-400">About</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                Engineering Foundations &amp; Applied AI Focus
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="surface-glass rounded-2xl border border-slate-800 p-6 sm:p-8">
                <p className="text-base leading-relaxed text-slate-200">
                  {PROFILE.bio}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Specialization</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">
                      Artificial Intelligence &amp; Machine Learning
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Current Focus</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">
                      Python, Flask &amp; Full-Stack Web Apps
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Based In</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="reveal-section border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400">Education</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Academic Track Record
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION.map((edu, index) => (
              <article
                key={edu.id}
                className="surface-glass flex flex-col justify-between rounded-2xl border border-slate-800 p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-700 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      0{index + 1}. {edu.timeline}
                    </span>
                    <GraduationCap className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-slate-50 sm:text-xl">
                    {edu.degree}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-indigo-300">
                    {edu.institution}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {edu.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-slate-800 pt-4">
                  <span className="text-xs font-medium text-slate-400">
                    {edu.highlightLabel}
                  </span>
                  <span className="font-mono text-lg font-semibold text-sky-400 tabular-nums">
                    {edu.highlightValue}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="reveal-section border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400">Technical Skills</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Languages, Frameworks &amp; Core Capabilities
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((group) => {
              const Icon = SKILL_ICON_MAP[group.id] || Code2;
              return (
                <article
                  key={group.id}
                  className="surface-glass rounded-2xl border border-slate-800 p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-700"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                    <h3 className="text-base font-semibold text-slate-50">
                      {group.category}
                    </h3>
                    <Icon className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  </div>

                  <ul className="mt-4 divide-y divide-slate-800/70">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-200 first:pt-0 last:pb-0"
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
    </>
  );
}
