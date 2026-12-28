import type { MarkdownInstance } from 'astro';
import { demoMarkdown, demos } from './demos';

interface Text {
  title: string;
  description: string;
  lead: string;
}

const files = import.meta.glob<MarkdownInstance<Text>>('./guides/**/*.md', { eager: true });

export const guides = Object.entries(files).map(([file, page]) => {
  const path = file.slice('./guides/'.length, -'.md'.length);
  return { path, page, demo: demos[path], ...page.frontmatter };
});

export type Guide = typeof guides[number];

export const guidePaths = () => guides.map(guide => ({ params: { guide: guide.path }, props: { guide } }));

export function guideMarkdown({ title, lead, demo, page }: Guide, site?: URL) {
  return [`# ${title}`, lead, demoMarkdown(demo), page.rawContent().trim()]
    .join('\n\n')
    .replace(/\]\(\/([\w/-]+)\/(?=[)#])/g, '](/$1.md')
    .replaceAll('](/', `](${site?.origin ?? ''}/`) + '\n';
}
