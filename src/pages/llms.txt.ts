import type { APIRoute } from 'astro';
import { guides } from '../guides';
import { extras, github, homebrew, projects } from '../projects';

export const GET: APIRoute = ({ site }) => new Response(`# Entwining

> Tools for working with coding agents. Each guide below is plain Markdown. The linked repositories hold the full documentation.

## Projects

${projects.map(({ id, name, summary }) => `- [${name}](${github}/${id}) ${summary}`).join('\n')}

## Install

- [${homebrew.name}](${github}/${homebrew.name}) ${homebrew.summary}

## Guides

${guides.map(({ path, title, description }) => `- [${title}](${site?.origin ?? ''}/${path}.md): ${description}`).join('\n')}

## Add-ons

${extras.map(({ name, summary, path }) => `- [${name}](${github}/${name}${path}) ${summary}`).join('\n')}
`);
