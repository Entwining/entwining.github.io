# Agent Guard

You ask for the TODOs in your project. Your agent starts searching your entire home folder. Agent Guard can stop that call before it runs.

## Would you let it run?

Your agent wants to run one of these. Decide first, then pick it to see what Agent Guard says.

### rg -n TODO ~

**Blocked**

```text
[policy:agent-guard/broad_scan] DENIED: A scan rooted at the home directory or ~/Library reaches every app-data entry. Scope the scan to a project path. …
```

It’s only a search, but from here it can reach other apps’ data and set off macOS permission prompts.

### rg -n TODO src

**Passes:** No message.

Same search, one folder. The agent gets its TODOs.

### cat .env

**Blocked**

```text
[policy:agent-guard/credential_file] DENIED: This reads a credential or environment file. …
```

The values would land in the conversation. The full message suggests ways to check a file without printing them.

### git stash pop

**Blocked**

```text
[policy:agent-guard/bare_stash_restore] DENIED: All worktrees and sessions in this repository share one stash list. After a failed or empty save, a bare `git stash pop` or `git stash apply` can restore another session's entry. …
```

With several agents in one repository, the top entry may not be yours. Naming the entry passes.

[Rules](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#how-the-guard-decides)

A pass is silent, and your agent’s [own permission rules still apply](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#how-the-guard-decides).

## Install

You’ll need an Apple silicon Mac and permission to change your agent’s settings.

```sh
brew install entwining/tap/agent-guard
```

Nothing is checked until you add the hook. Follow the steps for [Claude Code](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#register-claude-code), [Codex](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#register-codex), [Pi](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#register-pi) or [Antigravity CLI](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#call-from-an-antigravity-cli-hook), start a new session and [verify that it loaded](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#verify).

## Limits

Agent Guard reads a command before it runs. It can’t see which files a script opens later, and it can miss [syntax it doesn’t recognize or calls that never reach the hook](https://github.com/Entwining/agent-guard/blob/main/docs/setup.md#known-limits). Keep your sandbox on.
