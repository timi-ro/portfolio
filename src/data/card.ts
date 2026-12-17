import { resume } from '@/data/resume';

// Everything the virtual business card (/card) and its contact file show, taken from the résumé
// data so they stay in step with the rest of the site.
const { name, location, email, linkedin, github, stackoverflow, medium } = resume.personalInfo;
const current = resume.experience.find((exp) => exp.period.endsWith('Present')) ?? resume.experience[0];

export const SITE_URL = 'https://fatemehrostami.dev';

export const card = {
  name,
  title: current.role,
  company: current.company,
  companyUrl: current.companyUrl ?? '',
  location,
  email,
  website: SITE_URL,
  linkedin: `https://${linkedin}`,
  github: `https://${github}`,
  stackoverflow: `https://${stackoverflow}`,
  medium: `https://${medium}`,
};

// A vCard 3.0 file, which phones open as "add to contacts"
export function vCard() {
  const [first, ...rest] = card.name.split(' ');
  const last = rest.join(' ');
  const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(last)};${esc(first)};;;`,
    `FN:${esc(card.name)}`,
    `TITLE:${esc(card.title)}`,
    `ORG:${esc(card.company)}`,
    `EMAIL;TYPE=INTERNET,PREF:${card.email}`,
    `URL:${card.website}`,
    `URL;TYPE=LinkedIn:${card.linkedin}`,
    `URL;TYPE=GitHub:${card.github}`,
    `ADR;TYPE=WORK:;;;${esc(card.location.split(',')[0].trim())};;;${esc(card.location.split(',').slice(1).join(',').trim())}`,
    `NOTE:${esc(`${card.title} at ${card.company}. Met via ${card.website.replace('https://', '')}/card`)}`,
    'END:VCARD',
    '',
  ].join('\r\n');
}
