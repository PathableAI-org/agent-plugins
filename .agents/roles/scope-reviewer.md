# Scope reviewer: agent-plugins rules

These rules add to the `role-common` and `role-scope-reviewer` skills of the `pathable-engineering` plugin. Where they
seem to loosen a core rule, the core rule wins.

## The task

- The task is the file the request names, under `.git/orchestrate/`. `.agents/orchestrate.md#the-task-file` says which
  of its sections hold the scope, exclusions, acceptance criteria and version change that define what this diff owes.
  When it starts with an issue URL, read the issue with `gh api repos/PathableAI-org/agent-plugins/issues/<n>` for
  context; the file wins where they differ.
- A version bump, a `README.md` row update and a `.claude-plugin/marketplace.json` entry that the changed plugins need
  are in scope even when the task does not name them.
- Plugin-wide rewording, reordering or reformatting the task does not ask for is `out of scope`.

## Findings

Use IDs `SR-<n>`.
