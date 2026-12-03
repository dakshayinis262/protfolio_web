import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EducationAndSkills from './components/EducationAndSkills';
import Projects from './components/Projects';
import ResumeAchievements from './components/ResumeAchievements';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';
import PrintableResumeDocument from './components/PrintableResumeDocument';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.reveal-section');
    if (sections.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="no-print min-h-screen bg-[#0f172a] text-slate-100">
        <Navbar />
        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <EducationAndSkills />
          <Projects />
          <ResumeAchievements onOpenResume={() => setIsResumeOpen(true)} />
          <ContactFooter />
        </main>
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>

      <div className="print-only-resume hidden">
        <PrintableResumeDocument variant="print" />
      </div>
    </>
  );
}
