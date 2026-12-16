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

The argument is a person's prose, an issue in this repository, or an existing branch.

An issue filed by the `to-task` skill already holds the task headings and the person's confirmation: copy it to the
task file and skip step 4.

1. Read the request where it was given. Read the plugin files it touches and their `README.md` row, and list the
   consumers it affects ([Consumers](#consumers)).
2. Write the task to `.git/orchestrate/<branch>.md` in the main clone (create the folders), which is never
   committed, with these headings: Outcome, Scope (plugins and files), Out of scope, Acceptance criteria, Protected evidence and Version
   change. For an issue, copy its text and keep its URL at the top.
3. Protected evidence is the expected answers in every `scenarios.md` the task touches, unless the task changes that
   rule on purpose and names the scenario IDs it changes. Mark each criterion's evidence one-off unless a person asks
   for a new scenario.
4. If you wrote any of the task, send it to the person and wait for their confirmation before building. Record their
   answer at the end of the file.

Pass the task file's absolute path as `task` to the scope reviewer and the scenario reader.

## Red on base

This repository has no behaviour tests. Red on base applies only to a change to `scripts/check-plugins.mjs`: for each
new or changed check, plant the break it should catch in a scratch worktree of the base (`git worktree add --detach`)
with the new script copied in, run it, and expect that check to fail. Record each result as one-off evidence. Any
other task records `red on base: not applicable: no behaviour tests`.

## Scenarios

`plugins/pathable-engineering/skills/orchestrate/scenarios.md` is the loop's regression set, and
`plugins/pathable-engineering/skills/to-epic/scenarios.md` is the planning skills'. The selection runs the
`scenario-reader` reviewer when the orchestrate skill, the `orchestrate-epic` or `orchestrate-milestone` skill, a role
skill, a core agent, or the `to-epic`, `to-tickets` or `to-milestone` skill changes. Pass it as `scenarios` the
path of every `scenarios.md` under `plugins/`, and the task file. A mismatch it reports is blocking; fix the rule
text, or, when the task changes that rule on purpose, the expected answer.

## Consumers

These repositories use the plugins through their own `.agents/` files, and a merge here reaches them in their next
session with no release step:

- `PathableAI-org/styles` uses `pathable-engineering`, with a profile, role addenda and a repository verifier.
- `PathableAI-org/Pre-ETS` uses `pathable-engineering`, with a profile, role addenda and a repository verifier.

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
