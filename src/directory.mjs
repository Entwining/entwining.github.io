const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });

export function publicTools(repositories) {
  const tools = repositories
    .filter(repo => repo.visibility === 'public' && !repo.fork && !repo.archived &&
      repo.name !== '.github' && repo.name !== 'entwining.github.io')
    .map(({ name, description, stargazers_count }) => {
      if (!name || !Number.isInteger(stargazers_count)) throw new Error('Incomplete GitHub repository');
      return { id: name, description: description?.trim() ?? '', stars: stargazers_count };
    });
  if (!tools.length || new Set(tools.map(tool => tool.id)).size !== tools.length) {
    throw new Error('Expected a nonempty list of unique repositories');
  }
  return tools.sort((a, b) => b.stars - a.stars || a.id.localeCompare(b.id, 'en'));
}

export function directory(tools, guides) {
  const titles = new Map(guides.map(guide => [guide.path, guide.title]));
  const projects = [];
  const extras = [];
  for (const { id, description } of tools) {
    const title = titles.get(id);
    const first = sentences.segment(description).containing(0)?.segment ?? '';
    const rows = title ? projects : extras;
    rows.push({ id, name: title ?? id, summary: first.trim(), rest: description.slice(first.length) });
  }
  return { projects, extras };
}
