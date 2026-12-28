---
title: Maskey
description: Give GitHub CLI a token for one command with Maskey on macOS. See what your agent sees when a program prints, encodes or saves it.
lead: Your agent needs a token to list pull requests. Give it the name of the token instead. Maskey passes the value to one command, so you don’t have to paste it into the chat.
---

Wrap only the program that needs the token, because [that program gets the real value](https://github.com/Entwining/maskey/blob/main/docs/security.md).

## Install

You’ll need an Apple silicon Mac running macOS 13 or later, Apple’s Command Line Tools or Xcode, and [GitHub CLI](https://cli.github.com/) for this example. Apple hasn’t notarized Maskey, so the [Homebrew cask removes quarantine](https://github.com/Entwining/maskey/blob/main/docs/install.md#homebrew) when it installs or updates the app.

```sh
brew install --cask entwining/tap/maskey
mk setup
```

In the Maskey window, [create an entry](https://github.com/Entwining/maskey/blob/main/docs/usage.md#manage-entries) in the default store with `github` as the namespace and `GH_TOKEN` as the name. Paste in a [fine-grained token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token) that can only read your repository’s pull requests.

Give your agent this prompt. Replace `OWNER/REPO` with the owner and repository name from the GitHub URL.

> List the open pull requests with `mk run github/GH_TOKEN -- gh pr list -R github.com/OWNER/REPO`

## Limits

Masking covers exact matches in what a command prints. It can’t stop a program from [saving the token, sending it elsewhere or changing its form](https://github.com/Entwining/maskey/blob/main/docs/security.md).
