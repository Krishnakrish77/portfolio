import type { APIRoute } from 'astro';
import { articles, profile } from '../data/site';
import { url } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? 'https://krishnakrish77.github.io';
  const absolute = (path: string) => new URL(url(path), origin).toString();
  const article = articles[0];

  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.bio}`,
    '',
    `Focus: ${profile.focus}`,
    `Location: ${profile.location}`,
    `Current role: ${profile.role} at Workato`,
    `Education: M.Tech, Artificial Intelligence & Machine Learning, BITS Pilani (expected May 2028)`,
    '',
    '## Pages',
    '',
    `- [Home](${absolute('/')}): Overview, selected work, working approach, skills, AI evaluation bench, experience, and contact.`,
    `- [Selected work](${absolute('/work/')}): Workato, Esko, and applied AI/ML stories.`,
    `- [Projects](${absolute('/projects/')}): Genie API SDK, Dry Bean Classifier, PrintSight, TeleDirect7Bot, Career Coach, MovieR, Teams Overlay Hider, Mutefy, and AR Business Card.`,
    `- [Credentials](${absolute('/certifications/')}): Certifications and badges across automation, integration, security, testing, and applied AI/ML.`,
    `- [Blog](${absolute('/blog/')}): Notes on local AI and things I learned by building.`,
    '',
    '## Profiles',
    '',
    `- [GitHub](${profile.github})`,
    `- [LinkedIn](${profile.linkedin})`,
    `- [Blog](${profile.blog})`,
    `- [Email](mailto:${profile.email})`,
    '',
  ];

  if (article) {
    lines.push('## Selected posts', '', `- [${article.title}](${article.href}): ${article.description}`, '');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
