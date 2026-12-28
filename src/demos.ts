interface Entry {
  who: string;
  text: string;
  mark?: string;
  code?: boolean;
  tone?: 'stop' | 'go';
}

interface Step {
  label: string;
  entries: Entry[];
  note?: string;
}

export interface Demo {
  /** Also the page anchor for this section. */
  id: string;
  title: string;
  intro: string;
  command?: string;
  source?: { label: string; href: string };
  rows?: boolean;
  steps: Step[];
}

const hits = {
  user: { who: 'Line 1 · User', text: 'The cache layer keeps timing out under load. Should we keep Redis?' },
  reason: {
    who: 'Line 2 · Assistant',
    text: 'Decision: switch the session cache from Redis to SQLite with WAL, because the deployment is single-host and Redis adds an extra failure point.',
    mark: 'single-host',
  },
  search: { who: 'Line 3 · Call of Bash', text: 'rg -n redis src/cache', code: true },
  match: { who: 'Line 4 · Result of Bash', text: "src/cache/store.ts:12: import Redis from 'ioredis'", code: true },
  commit: { who: 'Line 5 · Call of Bash', text: "git commit -m 'Replace Redis session cache with SQLite'", code: true },
  result: { who: 'Line 6 · Result of Bash', text: '[main 9f3e2a1] Replace Redis session cache with SQLite', code: true },
} satisfies Record<string, Entry>;

export const demos: Record<string, Demo> = {
  rexume: {
    id: 'gallery',
    title: 'One bug, two agents',
    intro: 'A photo gallery sometimes opens a blank page. Follow 27 seconds of a recording.',
    source: { label: 'Recording', href: 'https://github.com/Entwining/rexume/issues/87' },
    steps: [
      {
        label: '0:02 Ask',
        entries: [
          { who: 'You', text: 'Next sometimes opens a blank page. Use Rexume to have Codex find the cause while Pi writes a failing test. Fix the bug, then ask the same Pi session to rerun the test.' },
          { who: 'Claude Code', text: "I'm starting Codex on the diagnosis and Pi on a failing test now." },
        ],
      },
      {
        label: '0:12 Split',
        entries: [
          { who: 'Pi', text: 'const next = nextPage(photos, 1, 2);\nassert.equal(next, null);', code: true },
          { who: 'Claude Code', text: 'Codex traced the empty-page bug to the Next check using <= instead of <…', mark: '<= instead of <' },
        ],
        note: 'Two agents, two answers. Pi has a test that fails and Codex knows why.',
      },
      {
        label: '0:24 Fix',
        entries: [
          { who: 'Claude Code', text: 'return next < photos.length ? index + 1 : null;', mark: '<', code: true },
          { who: 'Pi', text: 'The unchanged suite now passes: 3 tests, 3 passed, 0 failed. On the last full page Next returns null instead of an index with no photos, so it no longer opens a blank page.' },
        ],
        note: 'The Pi session that wrote the test also checks the fix.',
      },
      {
        label: '0:27 Report',
        entries: [
          { who: 'Claude Code', text: "The same Pi session reran its test after the fix and reports all 3 tests passing. I also ran the tests myself and got the same result. Codex's and Pi's tabs are still open.", mark: 'all 3 tests passing' },
        ],
        note: 'You never left the first chat.',
      },
    ],
  },

  'rexume/first-task': {
    id: 'gallery',
    title: 'The empty third page',
    intro: 'On page two, `nextPage(photos, 1, 2)` returns `2`, the index of a page with no photos. The two tests never check a full last page. Pi’s third test will.',
    steps: [],
  },

  sessidx: {
    id: 'search',
    title: 'Which result says why?',
    intro: 'You remember two names. The search finds three lines in one conversation. Open them.',
    command: "sessidx search 'Redis SQLite'",
    source: { label: 'Sample', href: 'https://github.com/Entwining/sessidx#find-the-conversation' },
    rows: true,
    steps: [
      {
        label: 'Line 6 · [main 9f3e2a1] Replace Redis session cache with SQLite',
        entries: [hits.commit, hits.result],
        note: 'The commit went through. It doesn’t say why.',
      },
      {
        label: "Line 5 · git commit -m 'Replace Redis session cache with SQLite'",
        entries: [hits.match, hits.commit, hits.result],
        note: 'This is the command that made the commit. Still no reason.',
      },
      {
        label: 'Line 2 · Decision: switch the session cache from Redis to SQLite…',
        entries: [hits.user, hits.reason, hits.search],
        note: 'Here it is. The app ran on one host.',
      },
    ],
  },

  'sessidx/find-a-decision': {
    id: 'search',
    title: 'What did you find?',
    intro: 'Search for the old name and the new one. What you do next depends on what comes back.',
    command: "sessidx search 'Redis SQLite'",
    rows: true,
    steps: [
      {
        label: 'Someone gives a reason',
        entries: [hits.user, hits.reason],
        note: 'Check who said it. The user reported timeouts. Claude suggested SQLite and gave the reason.',
      },
      {
        label: 'Only the commit',
        entries: [hits.result],
        note: 'You know the change happened. Read the lines around it, then the rest of the conversation.',
      },
      {
        label: 'The first line says INCOMPLETE or more',
        entries: [{ who: 'Status line format', text: 'sessidx search: 0 sessions · INCOMPLETE: CAUSE; WHAT TO DO', mark: 'INCOMPLETE', code: true, tone: 'stop' }],
        note: 'In a real result, the capitals after INCOMPLETE are replaced by the cause and what to do. Do that before you trust the results. For “more”, raise --limit or narrow the search.',
      },
      {
        label: 'Nothing useful',
        entries: [{ who: 'Try', text: "sessidx grep 'ioredis'", code: true }],
        note: 'Try another name from the code. Grep also reads past the part of a long command result that search indexes.',
      },
    ],
  },

  'agent-guard': {
    id: 'search',
    title: 'Would you let it run?',
    intro: 'Your agent wants to run one of these. Decide first, then pick it to see what Agent Guard says.',
    source: { label: 'Rules', href: 'https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#how-the-guard-decides' },
    rows: true,
    steps: [
      {
        label: 'rg -n TODO ~',
        entries: [{ who: 'Blocked', tone: 'stop', code: true, text: '[policy:agent-guard/broad_scan] DENIED: A scan rooted at the home directory or ~/Library reaches every app-data entry. Scope the scan to a project path. …' }],
        note: 'It’s only a search, but from here it can reach other apps’ data and set off macOS permission prompts.',
      },
      {
        label: 'rg -n TODO src',
        entries: [{ who: 'Passes', tone: 'go', text: 'No message.' }],
        note: 'Same search, one folder. The agent gets its TODOs.',
      },
      {
        label: 'cat .env',
        entries: [{ who: 'Blocked', tone: 'stop', code: true, text: '[policy:agent-guard/credential_file] DENIED: This reads a credential or environment file. …' }],
        note: 'The values would land in the conversation. The full message suggests ways to check a file without printing them.',
      },
      {
        label: 'git stash pop',
        entries: [{ who: 'Blocked', tone: 'stop', code: true, text: "[policy:agent-guard/bare_stash_restore] DENIED: All worktrees and sessions in this repository share one stash list. After a failed or empty save, a bare `git stash pop` or `git stash apply` can restore another session's entry. …" }],
        note: 'With several agents in one repository, the top entry may not be yours. Naming the entry passes.',
      },
    ],
  },

  maskey: {
    id: 'list',
    title: 'What does your agent see?',
    intro: 'In this made-up run, the token is `example-token-123`. The program always gets the real value. Your agent gets what comes back.',
    command: 'mk run github/GH_TOKEN -- …',
    steps: [
      {
        label: 'List PRs',
        entries: [
          { who: 'Program prints', text: '#12  Fix login redirect', code: true },
          { who: 'Agent sees', text: '#12  Fix login redirect', code: true, tone: 'go' },
        ],
        note: 'GitHub CLI signs in with the token and prints only the result.',
      },
      {
        label: 'Print it',
        entries: [
          { who: 'Program prints', text: 'token: example-token-123', mark: 'example-token-123', code: true },
          { who: 'Agent sees', text: 'token: ***', mark: '***', code: true, tone: 'go' },
        ],
        note: 'Maskey replaces an exact match in the output.',
      },
      {
        label: 'Encode it',
        entries: [
          { who: 'Program prints', text: 'ZXhhbXBsZS10b2tlbi0xMjM=', mark: 'ZXhhbXBsZS10b2tlbi0xMjM=', code: true },
          { who: 'Agent sees', text: 'ZXhhbXBsZS10b2tlbi0xMjM=', mark: 'ZXhhbXBsZS10b2tlbi0xMjM=', code: true, tone: 'stop' },
        ],
        note: 'That’s the same token in Base64. It no longer matches, so it gets through.',
      },
      {
        label: 'Save it',
        entries: [
          { who: 'Program prints', text: '(nothing)' },
          { who: 'Agent sees', text: '(nothing)', tone: 'stop' },
        ],
        note: 'The output looks safe, but the token is now in a file your agent may be able to read.',
      },
    ],
  },
};

const fence = (text: string) => '```text\n' + text + '\n```';

export function demoMarkdown({ title, intro, command, source, steps }: Demo) {
  return [
    `## ${title}`,
    intro,
    command && fence(command),
    ...steps.flatMap(({ label, entries, note }) => [
      `### ${label}`,
      ...entries.map(({ who, text, code }) => code ? `**${who}**\n\n${fence(text)}` : `**${who}:** ${text}`),
      note,
    ]),
    source && `[${source.label}](${source.href})`,
  ].filter(Boolean).join('\n\n');
}
