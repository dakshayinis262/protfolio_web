import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export function downloadStandaloneResumeHtml(): void {
  const escapeHtml = (value: string) =>
    value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(PROFILE.name)} — Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    header { border-bottom: 2px solid #cbd5e1; padding-bottom: 12px; }
    h1 { margin: 0; font-size: 26px; }
    .tagline { margin: 4px 0 8px; color: #334155; font-weight: 600; font-size: 14px; }
    .contact { font-size: 12px; color: #475569; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-top: 22px; color: #1e293b; }
    h3 { margin: 8px 0 2px; font-size: 14px; }
    p, li { font-size: 13px; color: #334155; }
    ul { margin: 6px 0 0; padding-left: 18px; }
    .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap; }
    .metric { font-weight: 700; font-size: 13px; color: #0f172a; }
    @media print { body { margin: 0; padding: 0; } }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(PROFILE.name)}</h1>
    <div class="tagline">${escapeHtml(PROFILE.tagline)}</div>
    <div class="contact">${escapeHtml(PROFILE.email)} · ${escapeHtml(PROFILE.phone)} · ${escapeHtml(PROFILE.location)} · ${escapeHtml(PROFILE.githubDisplay)} · ${escapeHtml(PROFILE.linkedinDisplay)}</div>
  </header>
  <section>
    <h2>Profile Summary</h2>
    <p>${escapeHtml(PROFILE.bio)}</p>
  </section>
  <section>
    <h2>Education</h2>
    ${EDUCATION.map(
      (edu) => `
      <div class="row">
        <div>
          <h3>${escapeHtml(edu.degree)}</h3>
          <p style="margin:0;">${escapeHtml(edu.institution)} · ${escapeHtml(edu.timeline)}</p>
        </div>
        <div class="metric">${escapeHtml(edu.highlightLabel)}: ${escapeHtml(edu.highlightValue)}</div>
      </div>`
    ).join('')}
  </section>
  <section>
    <h2>Technical Skills</h2>
    <ul>
      ${SKILL_CATEGORIES.map(
        (group) =>
          `<li><strong>${escapeHtml(group.category)}:</strong> ${escapeHtml(group.items.join(', '))}</li>`
      ).join('')}
    </ul>
  </section>
  <section>
    <h2>Projects</h2>
    ${PROJECTS.map(
      (project) => `
      <div>
        <div class="row">
          <h3>${escapeHtml(project.title)}</h3>
          <span style="font-size:12px;color:#475569;">${escapeHtml(project.tags.join(' · '))}</span>
        </div>
        <ul>
          ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
      </div>`
    ).join('')}
  </section>
  <section>
    <h2>Certifications</h2>
    <ul>
      ${CERTIFICATIONS.map(
        (cert) => `<li><strong>${escapeHtml(cert.title)}:</strong> ${escapeHtml(cert.focus)}</li>`
      ).join('')}
    </ul>
  </section>
  <section>
    <h2>Key Achievements</h2>
    <ul>
      ${ACHIEVEMENTS.map((ach) => `<li>${escapeHtml(ach.title)}</li>`).join('')}
    </ul>
  </section>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Dakshayini_S_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
