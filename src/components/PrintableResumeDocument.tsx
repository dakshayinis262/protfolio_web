import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface PrintableResumeDocumentProps {
  variant?: 'modal' | 'print';
}

export default function PrintableResumeDocument({
  variant = 'modal',
}: PrintableResumeDocumentProps) {
  const isPrint = variant === 'print';

  return (
    <div
      className={
        isPrint
          ? 'bg-white text-slate-900'
          : 'rounded-xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-10'
      }
    >
      <header className="border-b border-slate-300 pb-4">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {PROFILE.name}
        </h1>
        <p className="mt-1 text-sm font-medium text-slate-700">{PROFILE.tagline}</p>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
          <span>{PROFILE.email}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{PROFILE.phone}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.githubDisplay}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.linkedinDisplay}</span>
        </div>
      </header>

      <section className="mt-5">
        <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
          Profile Summary
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
          {PROFILE.bio}
        </p>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
          Education
        </h2>
        <div className="mt-2.5 space-y-2.5">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="flex flex-col justify-between gap-1 sm:flex-row">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{edu.degree}</h3>
                <p className="text-xs text-slate-600">
                  {edu.institution} · {edu.timeline}
                </p>
              </div>
              <div className="shrink-0 font-mono text-xs font-semibold text-slate-900 tabular-nums sm:text-right">
                {edu.highlightLabel}: {edu.highlightValue}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
          Technical Skills
        </h2>
        <div className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.id}>
              <span className="font-semibold text-slate-900">{group.category}:</span>{' '}
              <span>{group.items.join(', ')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
          Projects
        </h2>
        <div className="mt-2.5 space-y-3">
          {PROJECTS.map((project) => (
            <div key={project.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">{project.title}</h3>
                <span className="text-[11px] font-medium text-slate-600">
                  {project.tags.join(' · ')}
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Certifications
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id}>
                <span className="font-semibold text-slate-900">{cert.title}</span> — {cert.focus}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
            Key Achievements
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
            {ACHIEVEMENTS.map((ach) => (
              <li key={ach.id}>{ach.title}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
