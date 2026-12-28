import { renameSync, writeFileSync } from 'node:fs';
import { Octokit } from '@octokit/rest';
import { publicTools } from '../src/directory.mjs';

const github = new Octokit({ auth: process.env.GH_TOKEN });
const repositories = await github.paginate(github.rest.repos.listForOrg, {
  org: 'Entwining', type: 'public', per_page: 100,
});
const tools = publicTools(repositories);
const file = 'src/repositories.json';
writeFileSync(file + '.tmp', JSON.stringify(tools, null, 2) + '\n');
renameSync(file + '.tmp', file);
