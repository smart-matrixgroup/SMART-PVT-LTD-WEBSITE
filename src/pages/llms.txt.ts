// /llms.txt — a plain summary of the company for AI assistants (ChatGPT, Claude, Perplexity, Gemini).
// Generated from site.ts so prices and contacts never drift.
import { SITE_URL, company, services, projects } from '../data/site';

export function GET() {
  const c = company.contact;
  const lines = [
    `# ${company.name}`,
    '',
    `> ${company.description}`,
    '',
    `Registered software company in Trincomalee, Sri Lanka (Reg. No. ${company.registration.number}, incorporated ${company.registration.incorporated}). Works in English, Tamil and Sinhala with businesses across Sri Lanka and abroad.`,
    '',
    `- Phone / WhatsApp: ${c.phoneDisplay}`,
    `- Office line: ${c.landlineDisplay}`,
    `- Email: ${c.email}`,
    `- Office: ${[c.address, `${c.city} ${c.postalCode}`.trim(), c.country].filter(Boolean).join(', ')}`,
    `- Book a free consultation: ${SITE_URL}/book`,
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.name}](${SITE_URL}/services/${s.id}): ${s.short} Price: ${s.price}.`),
    '',
    '## Case studies',
    '',
    ...projects.filter((p) => p.slug).map((p) => `- [${p.name}](${SITE_URL}/work/${p.slug}): ${p.summary}`),
    '',
    '## More',
    '',
    `- [Software company in Trincomalee](${SITE_URL}/software-company-trincomalee)`,
    `- [Free QR code maker](${SITE_URL}/free-qr): free, no login, codes never expire`,
    `- [Blog and guides](${SITE_URL}/blog)`,
    `- [Privacy policy](${SITE_URL}/privacy-policy)`,
    `- [Terms](${SITE_URL}/terms)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
