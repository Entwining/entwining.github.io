# Maskey

Your agent needs a token to list pull requests. Give it the name of the token instead. Maskey passes the value to one command, so you don’t have to paste it into the chat.

## What does your agent see?

In this made-up run, the token is `example-token-123`. The program always gets the real value. Your agent gets what comes back.

```text
mk run github/GH_TOKEN -- …
```

### List PRs

**Program prints**

```text
#12  Fix login redirect
```

**Agent sees**

```text
#12  Fix login redirect
```

GitHub CLI signs in with the token and prints only the result.

### Print it

**Program prints**

```text
token: example-token-123
```

**Agent sees**

```text
token: ***
```

Maskey replaces an exact match in the output.

### Encode it

**Program prints**

```text
ZXhhbXBsZS10b2tlbi0xMjM=
```

**Agent sees**

```text
ZXhhbXBsZS10b2tlbi0xMjM=
```

That’s the same token in Base64. It no longer matches, so it gets through.

### Save it

**Program prints:** (nothing)

**Agent sees:** (nothing)

The output looks safe, but the token is now in a file your agent may be able to read.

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
