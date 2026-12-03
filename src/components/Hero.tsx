import { useState } from 'react';
import { ArrowDownRight, FileText, Github, Linkedin, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-800/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-sky-400">
              {PROFILE.university} · {PROFILE.location}
            </p>

            <h1 className="mt-3 text-[clamp(2.25rem,4.3vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-slate-50">
              Hi, I&apos;m <span className="text-sky-400">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-indigo-300 sm:text-lg">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-sky-400/60 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Dakshayini S on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/60 text-slate-300 transition-colors duration-150 hover:border-sky-400/60 hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Dakshayini S on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/60 text-slate-300 transition-colors duration-150 hover:border-indigo-400/60 hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 sm:h-80 lg:h-full lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Minimalist dark developer workstation with analytical waveforms"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#1e293b] to-slate-950 p-8 text-center">
                  <Terminal className="h-10 w-10 text-sky-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-slate-100">
                    AI &amp; Software Engineering
                  </p>
                  <p className="mt-1 text-sm text-slate-400">Python · C · Flask · Web Development</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 divide-y divide-slate-800/80 rounded-xl border border-slate-800/80 surface-glass sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <div className="font-mono text-2xl font-semibold tracking-tight text-slate-50 tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
