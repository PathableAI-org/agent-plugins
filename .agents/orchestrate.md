# Leading a task in agent-plugins

These are this repository's rules for the lead of the `orchestrate` loop. They add to the
`pathable-engineering:orchestrate` skill and the profile in `.agents/orchestration.yml`.

This repository holds prose for agents: skills, agent definitions and plugin manifests. Most changes are prose only,
so the lead usually writes them and records each on the Evidence section's `Lead edits:` line. Brief the implementer
for a script, for a new plugin's scaffolding, or when the prose is long and already decided.

## Which version runs the loop

The loop runs the `pathable-engineering` plugin installed in the session, which follows `main`, never the working
tree. A task that changes the orchestrate skill, a role skill or a core agent is reviewed by the rules on `main`. Never
point a subagent at the working tree's copy of a role skill to make it follow the new rules.

## Intake

The argument is an issue in this repository, a person's prose, or an existing branch.

An issue whose title starts with `draft:` is not a task. Do not start on it: tell the person it needs a grilling
session and `/pathable-engineering:to-epic` first.

1. Read the request where it was given, and an issue's comments. For a child issue, read its parent epic too. Read the
   plugin files the request touches and their `README.md` row.
2. Write the task to `.git/orchestrate/<branch>.md` in the main clone (create the folders), which is never
   committed, as [The task file](#the-task-file) says.
3. Search the consumers when the task removes or renames a name ([Consumers](#consumers)).
4. A filed epic or child issue is a confirmed task, and so is any other filed issue that is not a draft: start without
   asking for confirmation. With no issue, whether the argument is prose or a branch, send the person the task file,
   wait for their confirmation before building, and record their answer at the end of the file.

Pass the task file's absolute path as `task` to the code reviewer, the scope reviewer and the scenario
reader.

### The task file

For an issue, put its URL at the top and copy its body unchanged. For a child issue, add the parent's URL and copy the
parent's Outcome, Out of scope, Verification and Implementation approach after it. The sections serve as the task like
this:

| The task's | In an epic | In a child issue |
| --- | --- | --- |
| Outcome | Outcome | the parent's Outcome |
| Scope | In scope | What to build |
| Exclusions | Out of scope | the parent's Out of scope |
| Acceptance criteria | Verification and Completion evidence | Acceptance criteria |
| Version change | Version change | Version change |
| Protected evidence | [Protected scenarios](#protected-scenarios) | Protected scenarios |
| Consumer follow-ups | Consumer follow-ups | Consumer follow-ups |

For an issue with other headings, such as a defect, use its own sections that hold the same content under another name.
With no issue, write the epic's headings from this table yourself.

Then add a `Lead's notes` section with the files the task changes and what you worked out yourself:

- When an issue has nothing under Version change, Protected scenarios or Consumer follow-ups, work the content out from
  the rest of the issue and the files, and do not stop. Record it under `Decided without asking`: the protected
  scenarios as `drafted-claims`, the other two as `other`.
- When a plugin's version on `main` is no longer the one the issue gives, keep the issue's step (patch, minor or
  major) and take the next number. That follows the issue, so it needs no entry.
- Mark each criterion's evidence one-off unless the issue asks for a new scenario.

### Protected scenarios

Every expected answer in every `scenarios.md` is protected, except those the issue names by scenario ID as changing on
purpose. With no issue, the task file the person confirmed takes the issue's place in this section.

- **Named by the issue.** The change is not loosened evidence, and the issue is the person's answer to it. Record it on
  the `Test changes:` line as `<ID>: changed as the issue says`, with no `Decided without asking` entry.
- **Any other** changed, reworded or removed scenario is loosened evidence: stop for the person (`weakens-check`). An ID
  that only `Lead's notes` holds does not count as named by the issue.

A new scenario changes no existing one and is not loosened evidence.

## Red on base

This repository has no behaviour tests. Red on base applies only to a change to `scripts/check-plugins.mjs`: for each
new or changed check, plant the break it should catch in a scratch worktree of the base (`git worktree add --detach`)
with the new script copied in, run it, and expect that check to fail. Record each result as one-off evidence. Any
other task records `red on base: not applicable: no behaviour tests`.

## Scenarios

Each `scenarios.md` under `plugins/` is a regression set of fixed questions. `select.table` in the profile is the only
list of paths that start a run of the `scenario-reader`.

- A path is on that list when the reader answers a scenario from it: the skill folder the `scenarios.md` sits in, each
  other skill its opening lines name, and the agents and role skills that those name or start. No other path is on the
  list, and a change to one starts no run, even when it repeats a sentence that a scenario tests.
- Whoever adds a scenario adds each path it is answered from to the list, in the same pull request.

Pass the reader the task file, and as `scenarios` the paths of the files the whole diff calls for:

| The diff touches | `scenarios` |
| --- | --- |
| `plugins/pathable-engineering/`, whatever else it touches | Every `scenarios.md` under `plugins/`, since `requirements` and `formal-specs` build on that plugin |
| `plugins/requirements/` and not `plugins/pathable-engineering/` | Every `scenarios.md` under `plugins/requirements/` and `plugins/formal-specs/`, since `formal-specs` builds on `requirements` |
| `plugins/formal-specs/` and neither of the other two | Every `scenarios.md` under `plugins/formal-specs/` |

A run answers every scenario in the files it gets: the groups in a `scenarios.md` are for reading and editing. Each
finding the reader reports is blocking: fix the rule text, or, when the issue names that scenario as changing
([Protected scenarios](#protected-scenarios)), the expected answer. For a `BAD ROW`, fix the row's cells and keep their
text. The reply's `Answers:` line names the file that holds every answer, for a finding that needs a closer look.

### What a pass proves

A pass shows that, for one reader in one pass, the text still gives the expected answers. It does not show that an agent
follows the text in a real session, or that a rule without a scenario still holds.

### A new scenario fails once

A scenario that any text would satisfy protects nothing, so each new one is seen to fail once before it merges. Start a
fresh reader, and do not tell it what was altered or that anything was:

- **The change adds the rule:** in a throwaway copy of the base, add only the new rows of the `scenarios.md` and commit
  them, so that the request's `base` and `head` are both that commit. The reader's answer differs from the expected one,
  or it finds none.
- **The rule was already there:** alter it in a throwaway copy of the repository, everywhere the copy states it, and
  commit so that the request's `base` and `head` both hold the alteration. The reader reports the scenario.

Rewrite or leave out a scenario that the reader does not report. Record each result in the pull request, as one-off
evidence.

## One-off trials

A trial shows whether agents follow changed text. When a task's evidence includes one:

- Start fresh agents that follow the changed files, not the installed plugin.
- Where the trial looks for a finding, plant the mistake to be found.
- Tell no agent what you expect.
- Run each trial twice.
- Report every result as it is, a miss or a disagreement between the two runs included.

## Code examples

A change to an Alloy, Quint or TypeScript example in a skill runs that example once, as the changed file gives it, and
records the result in the pull request as one-off evidence.

## Consumers

These repositories use the plugins through their own `.agents/` files:

| Repository | Plugins it enables |
| --- | --- |
| `PathableAI-org/styles` | `pathable-engineering`, `effect` |
| `PathableAI-org/Pre-ETS` | `pathable-engineering`, `formal-specs` |
| `PathableAI-org/github-workflows` | `pathable-engineering`, `pathable-context` |

Each one pins an agent-plugins commit in its `.claude/settings.json`, so a merge here reaches it when a change there
moves the pin. A session that loads the plugins from a claude.ai account follows `main` instead, so do not count on the
pin to hold back a break.

When a task removes or renames a name (a skill, agent, file, heading, profile key, request field or reply line), search
the agent files of all three on their default branches, read-only, for the old name. In a clone:

```sh
git fetch origin main
git grep -n -F -e '<old name>' origin/main -- .agents .claude .github ':(glob)**/AGENTS.md' ':(glob)**/CLAUDE.md'
```

With no clone, read the same files with `gh api`. Record in the task file and under the pull request's Consumer
follow-ups what you searched for in each repository and each file that uses it, or that none does.

A change that removes or renames a profile key, request field, reply line, skill, agent or file name a consumer names
is breaking. Keep the old name working, marked deprecated, as `profile.md` does for `agents`, or stop for the person.
Never write to a consumer repository from this task; list the follow-up there in the pull request.

## Stop points

Besides the skill's stop points, stop for the person when:

- the change removes or renames something a consumer names, with no deprecation path;
- the change edits a rule in `role-common` or a role skill that loosens what a role must do;
- the change adds or changes a check in `scripts/check-plugins.mjs`, or adds any CI workflow (a person approves new
  checks);
- the change names another repository, a Notion page or a file outside its plugin from plugin content.

## Changing what a lead asks or decides

The orchestrate skill's stop points and `Decided without asking` categories set the line between what a lead asks
the person and what it decides itself. That line moves only with evidence, and only by a change to the skill made
through a task the person confirms. A lead never moves it on its own. The review rule for that task:

- a reason to ask with about 20 logged asks and no changed outcome may become a decided category;
- a decided category with a decision the person reversed at merge may become a reason to ask again, or a new one;
- the fixed stop points that stay (such as `merge-approval`, `size` or `ladder`) never move.

## After the merge

1. Remove any worktree you or your subagents left.
2. Tell the person each consumer follow-up the pull request listed, so it can become its own task in that repository.
