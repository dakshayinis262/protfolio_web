import { Award, CheckCircle2, Download, Eye, FileText, Printer } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { downloadStandaloneResumeHtml } from '../utils/resumeExport';

interface ResumeAchievementsProps {
  onOpenResume: () => void;
}

export default function ResumeAchievements({ onOpenResume }: ResumeAchievementsProps) {
  return (
    <section id="resume" className="reveal-section border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-400">Resume &amp; Achievements</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Credentials, Certifications &amp; Printable Resume
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="surface-glass rounded-2xl border border-slate-800 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-slate-50">Certifications</h3>
                <Award className="h-5 w-5 text-sky-400" aria-hidden="true" />
              </div>

              <ul className="mt-5 divide-y divide-slate-800/70">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-sm font-semibold text-slate-100 sm:text-base">
                        {cert.title}
                      </h4>
                      <span className="text-xs font-medium text-indigo-300 shrink-0">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {cert.focus}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-glass rounded-2xl border border-slate-800 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-slate-50">Key Achievements</h3>
                <CheckCircle2 className="h-5 w-5 text-sky-400" aria-hidden="true" />
              </div>

              <ul className="mt-5 divide-y divide-slate-800/70">
                {ACHIEVEMENTS.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-100">{item.title}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-sky-400 tabular-nums shrink-0">
                      {item.metric}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="surface-glass flex h-full flex-col justify-between rounded-2xl border border-slate-800 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-50">
                      Interactive Resume Summary
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Structured overview ready for recruiters &amp; PDF export
                    </p>
                  </div>
                  <FileText className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                </div>

                <div className="mt-6 space-y-5 text-sm">
                  <div>
                    <p className="text-xs font-medium text-sky-400">Candidate</p>
                    <p className="mt-1 text-base font-bold text-slate-50">{PROFILE.name}</p>
                    <p className="mt-0.5 text-xs text-slate-300">{PROFILE.tagline}</p>
                  </div>

                  <div className="border-t border-slate-800/80 pt-4">
                    <p className="text-xs font-medium text-sky-400">Education Highlights</p>
                    <div className="mt-2 space-y-2">
                      {EDUCATION.map((edu) => (
                        <div
                          key={edu.id}
                          className="flex items-baseline justify-between gap-4 text-xs"
                        >
                          <span className="font-medium text-slate-200">{edu.degree}</span>
                          <span className="font-mono font-semibold text-slate-100 tabular-nums shrink-0">
                            {edu.highlightValue}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-800/80 pt-4">
                    <p className="text-xs font-medium text-sky-400">Technical Stack</p>
                    <div className="mt-2 space-y-1.5 text-xs text-slate-300">
                      {SKILL_CATEGORIES.map((group) => (
                        <p key={group.id}>
                          <span className="font-semibold text-slate-100">{group.category}:</span>{' '}
                          {group.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-6">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print / Save Resume as PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                >
                  <Eye className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Preview</span>
                </button>

                <button
                  type="button"
                  onClick={downloadStandaloneResumeHtml}
                  aria-label="Download Resume HTML file"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
