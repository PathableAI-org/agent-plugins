# Implementer: agent-plugins rules

These rules add to the `role-common` and `role-implementer` skills of the `pathable-engineering` plugin. Where they
seem to loosen a core rule, the core rule wins.

## What to read

Read `.agents/plugin-rules.md` before you change anything under `plugins/`, and follow it.

## Work

- Prose is the product here. Write each rule once, in the file the brief names, and link to it from elsewhere.
- Bump the `version` in `.claude-plugin/plugin.json` of every plugin you change, as `.agents/git-workflow.md#versions`
  says, and update the plugin's `README.md` row when a skill or agent is added, removed or renamed. Both count as
  files the brief names.
- Never change an expected answer in a `scenarios.md` file unless the brief's `task` says that the issue, or the task
  the person confirmed, names that scenario ID as changing. A scenario that no longer matches your change is a conflict:
  report it under Conflicts.
- Run `node scripts/check-plugins.mjs --base <base>` only when the brief lists it under `quick checks`.
