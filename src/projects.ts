export const github = 'https://github.com/Entwining';

// Each share image prints its summary, so change them together.
export const projects = [
  {
    id: 'agent-guard',
    card: 'https://github.com/user-attachments/assets/45e0887a-625a-42d1-ae79-f917ef67447e',
    name: 'Agent Guard',
    summary: 'checks shell commands before agents run them on macOS.',
    terms: 'narrow a search to one folder, hook, block',
  },
  {
    id: 'maskey',
    card: 'https://github.com/user-attachments/assets/d8caf716-3cba-4b75-99a3-183635c1014b',
    name: 'Maskey',
    summary: 'passes a saved token to a command on your Mac.',
    terms: 'list pull requests with a token, credentials, keychain, secrets',
  },
  {
    id: 'rexume',
    card: 'https://github.com/user-attachments/assets/38730d74-2246-4dff-ab41-67908ef29b2d',
    name: 'Rexume',
    summary: 'lets one agent hand work to others in the Rex terminal.',
    terms: 'fix a bug with two agents, claude code, codex, pi',
  },
  {
    id: 'sessidx',
    card: 'https://github.com/user-attachments/assets/23ea88e7-20e5-41ee-925a-a8276574afe1',
    name: 'Sessidx',
    summary: 'searches past chats with coding agents on your Mac.',
    terms: 'trace a commit to a decision, history, sessions',
  },
];

export const extras = [
  { name: 'claude-marketplace', summary: 'has preallow, which can approve blocked calls in Claude Code without asking you.', path: '/blob/main/plugins/preallow/README.md#before-installing', terms: 'plugins, permissions' },
  { name: 'pi-extensions', summary: 'adds a sandbox, timeouts and quoted selections to Pi.', path: '#extensions', terms: 'package' },
  { name: 'renovate-config', summary: 'groups routine updates and merges them once checks pass.', path: '#group-dependency-updates', terms: 'preset, dependencies' },
  { name: 'rex-plugins', summary: 'quotes selections, confirms closing and shows agent usage in Rex.', path: '#plugins', terms: 'terminal' },
];

export const homebrew = {
  name: 'homebrew-tap',
  summary: 'installs any of the four tools on an Apple silicon Mac.',
  terms: 'brew, package',
};
