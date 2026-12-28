import { directory } from './directory.mjs';
import { guides } from './guides';
import tools from './repositories.json';

export const github = 'https://github.com/Entwining';
export const { projects, extras } = directory(tools, guides);

// The alt text describes the wording printed on each share image.
export const cards = new Map([
  ['agent-guard', {
    url: 'https://github.com/user-attachments/assets/45e0887a-625a-42d1-ae79-f917ef67447e',
    alt: 'Agent Guard checks shell commands before agents run them on macOS.',
  }],
  ['maskey', {
    url: 'https://github.com/user-attachments/assets/d8caf716-3cba-4b75-99a3-183635c1014b',
    alt: 'Maskey passes a saved token to a command on your Mac.',
  }],
  ['rexume', {
    url: 'https://github.com/user-attachments/assets/38730d74-2246-4dff-ab41-67908ef29b2d',
    alt: 'Rexume lets one agent hand work to others in the Rex terminal.',
  }],
  ['sessidx', {
    url: 'https://github.com/user-attachments/assets/23ea88e7-20e5-41ee-925a-a8276574afe1',
    alt: 'Sessidx searches past chats with coding agents on your Mac.',
  }],
]);

export const terms = new Map([
  ['agent-guard', 'narrow a search to one folder, hook, block, shell commands'],
  ['maskey', 'list pull requests with a token, credentials, keychain, secrets'],
  ['rexume', 'fix a bug with two agents, terminal'],
  ['sessidx', 'trace a commit to a decision, history, sessions'],
  ['claude-marketplace', 'plugins, permissions'],
  ['pi-extensions', 'package'],
  ['renovate-config', 'preset, dependencies'],
  ['rex-plugins', 'terminal'],
  ['homebrew-tap', 'package'],
]);

const documentation = new Map([
  ['claude-marketplace', '/blob/main/plugins/preallow/README.md#before-installing'],
  ['pi-extensions', '#extensions'],
  ['renovate-config', '#group-dependency-updates'],
  ['rex-plugins', '#plugins'],
]);

export function repoLink(id: string) {
  return github + '/' + id + (documentation.get(id) ?? '');
}
