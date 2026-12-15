import {
  CERTIFICATIONS,
  EDUCATION,
  PERSONAL_INFO,
  PROJECTS,
  RESEARCH_AND_ACTIVITIES,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export function downloadResume(): void {
  const lines: string[] = [
    PERSONAL_INFO.name.toUpperCase(),
    `${PERSONAL_INFO.location} | ${PERSONAL_INFO.email} | ${PERSONAL_INFO.phone}`,
    `GitHub: ${PERSONAL_INFO.github}`,
    `LinkedIn: ${PERSONAL_INFO.linkedin}`,
    '',
    'PROFESSIONAL SUMMARY',
    '--------------------',
    PERSONAL_INFO.summary,
    '',
    'EDUCATION',
    '---------',
    ...EDUCATION.map(
      (edu) =>
        `- ${edu.institution} — ${edu.degree} (${edu.score}) | ${edu.period}${
          edu.location ? ` | ${edu.location}` : ''
        }`
    ),
    '',
    'TECHNICAL SKILLS',
    '----------------',
    ...SKILL_CATEGORIES.map((cat) => `- ${cat.title}: ${cat.items.join(', ')}`),
    '',
    'FEATURED PROJECTS',
    '-----------------',
    ...PROJECTS.flatMap((proj) => [
      `* ${proj.title} – ${proj.subtitle}`,
      `  Technologies: ${proj.technologies.join(', ')}`,
      `  ${proj.description}`,
      ...(proj.highlights ? proj.highlights.map((h) => `  - ${h}`) : []),
      '',
    ]),
    'RESEARCH & ACTIVITIES',
    '---------------------',
    ...RESEARCH_AND_ACTIVITIES.map((item) => `- ${item.title}: ${item.description}`),
    '',
    'CERTIFICATIONS',
    '--------------',
    ...CERTIFICATIONS.map(
      (cert) => `- ${cert.issuer ? `${cert.issuer} – ` : ''}${cert.title}`
    ),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Kaushik_S_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
