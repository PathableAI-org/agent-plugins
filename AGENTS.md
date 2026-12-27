# Agent instructions

This repository is PathAble's Claude Code plugin marketplace. Each plugin is a folder under `plugins/`, listed in
`.claude-plugin/marketplace.json`. Consumer repositories install the plugins; nothing here is built or deployed.

Read the owning file for the task in front of you, only when it is relevant.

| When you are… | Read |
| --- | --- |
| Writing or changing anything under `plugins/` | `.agents/plugin-rules.md` |
| Branching, versioning, writing a pull request body or merging | `.agents/git-workflow.md` |
| Planning a change by interview, or turning a plan into an epic | `.agents/planning.md`, then `/pathable-engineering:to-epic` |
| Leading a change through the `pathable-engineering:orchestrate` loop | `.agents/orchestration.yml` and `.agents/orchestrate.md` |
| Playing a core role in that loop | your role's addendum under `.agents/roles/` |

`README.md` is for people; read it only when you are changing it.

## Before committing

Run `node scripts/check-plugins.mjs --base <base>` with the branch's base commit. It runs Claude Code's plugin
validator on the marketplace and each plugin, checks that the marketplace lists every plugin folder, that every changed
plugin's version rose, and that links in plugin Markdown stay inside their plugin and resolve. Never loosen it to get a
green run; a person approves any change to it.
