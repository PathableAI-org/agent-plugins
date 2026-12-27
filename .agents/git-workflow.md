# Git workflow for agent-plugins

## Branches and commits

- Branch from the current `main`. Org rules require every change to land on `main` through a pull request; `main`
  allows squash merges only and keeps a linear history.
- Commit messages are short imperative sentences in sentence case, such as `Add requirements plugin for durable
  requirements`. The squash commit takes the pull request title with its number.
- Never force-push a branch with an open pull request, and never rewrite `main`.

## Versions

Every plugin whose files change gets a higher `version` in its `.claude-plugin/plugin.json`, in the same pull
request (the check fails otherwise). Use semver:

- **patch** for a wording fix or a clarification that changes no rule;
- **minor** for a new or changed rule, skill, agent, profile key or field, including a deprecation;
- **major** only for a removal a consumer must act on, and only with the person's approval.

A new plugin starts at `0.1.0` and gets an entry in `.claude-plugin/marketplace.json` and a row in `README.md`.

## Pull request body

Open with the attribution lines the session gives, then these headings:

```markdown
## Why

What prompted the change and what the person accepted, in a short paragraph. Each plugin's version before and after.

## What changes

A numbered list, one item per rule or file group that changed, each saying what an agent now does differently.

## Evidence

The orchestrate Evidence section, with this repository's evidence extras.

## For the reviewer

Anything new that the reviewer should judge, files that grew a lot, and other plugins left unchanged.

## Consumer follow-ups

Each change a consumer repository must make, or none.
```

## Merge

The profile sets `merge: plan-approved` with the mode `on`. A pull request whose issue, or that issue's parent epic,
carries the `merge:agent` label merges without the person when every item of the `orchestrate` skill's plan approval
holds. The repository has no routine class, so any other pull request needs the person's approval of its current head.
`.agents/orchestrate.md#protected-scenarios` says which scenario changes count as loosened evidence.

Merge with a squash merge pinned to the approved head SHA, and only with every check on that head passed:

```sh
gh api -X PUT repos/PathableAI-org/agent-plugins/pulls/<number>/merge -f merge_method=squash -f sha=<head SHA>
```

### Keeping a branch up to date

`main` accepts a pull request only when `CI result` passed and the branch holds the current tip of `main`. When the
branch is behind, merge `origin/main` into it as the `orchestrate` skill's `merging.md` says.

A merge can leave two rules that disagree, even without a conflict. After each merge of `main`, list the **merged
files** before you push:

- each file that both sides changed: `main`, by `git diff --name-only <branch head before the merge>...origin/main`,
  and the pull request, by `git diff --name-only origin/main...HEAD`;
- each file that one side changed and that links to, is linked from, or names a file the other side changed, together
  with that other file.

A `plugin.json` where the two sides differ only in `version` is not a merged file.

- **With merged files,** the last code review does not cover the new head, with or without a conflict. Start a code
  review round on it, with the new tip of `main` as `base` and the head reviewed last as `since`, and push only when it
  is clean. `merging.md` still says whether an approval covers the new head: a clean round that leads to no change does
  not end one.
- **With none,** the last code review covers the new head as `merging.md` says.

Record each merge of `main` on the Evidence section's `Reviews:` line, with the round it took or `no merged files`.
