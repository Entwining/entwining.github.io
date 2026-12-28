import type { APIRoute } from 'astro';
import { guides } from '../guides';
import { extras, projects, repoLink } from '../projects';

function list(rows: typeof projects) {
  return rows.map(({ id, name, summary }) => `- [${name}](${repoLink(id)}) ${summary}`.trimEnd()).join('\n');
}

export const GET: APIRoute = ({ site }) => new Response(`# Entwining

> Tools for working with coding agents. Each guide below is plain Markdown. The linked repositories hold the full documentation.

## Projects

${list(projects)}

## Guides

${guides.map(({ path, title, description }) => `- [${title}](${site?.origin ?? ''}/${path}.md): ${description}`).join('\n')}

## Add-ons

${list(extras)}
`);
