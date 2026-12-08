# Planning

This is the planning file the `pathable-engineering` planning skills read (`grilling`, `grill-me`, `grill-with-docs`
and `domain-modeling`). The skills hold the method; this file holds what is specific to agent-plugins. Links are
relative to `.agents/`.

## Plans

### Change

A change to one or more existing plugins: a new or changed rule, skill, agent, profile key or field. The task headings
in [the `to-task` skill](../.claude/skills/to-task/SKILL.md) are what this plan settles; do not restate them.

1. **Outcome**: what an agent will do differently, in which repositories, and why the person wants it. Everything else
   depends on it.
2. **Scope** and **Out of scope**: the plugins and files that change. Read those files and
   [plugin-rules.md](plugin-rules.md) before recommending. Recommend where each new rule lives, in one file only.
3. **Consumers**: which repositories in [the consumers list](orchestrate.md#consumers) the change reaches, whether it
   breaks a name they use, and the follow-up each needs.
4. **Version change**: recommend patch, minor or major for each plugin, as [Versions](git-workflow.md#versions) says.
5. **Verification**: the acceptance criteria and what shows each one: the check script, a scenario a fresh reader
   answers from the files, or a trial run in a consumer session. Name the scenario IDs whose expected answers the change
   alters on purpose. Then whether any new scenario is durable or the evidence is one-off.

### New plugin

A new plugin in this marketplace.

1. **Outcome** and **who uses it**: the practice it carries and the repositories that will enable it.
2. **Boundary**: why it is a new plugin rather than skills in an existing one, and its dependencies on other plugins.
3. **Skills and agents**: each one's name, trigger description and job, and which is the workflow a person runs.
4. **Repository file**: what a consumer adds to use it (a section of `.agents/planning.md`, a profile key or its own
   convention file), with its fields.
5. **Verification**, as for a change. A new plugin starts at version `0.1.0`.

## Seeding from an issue

Treat an issue's task headings as seed. Treat a comment from the repository owner as fixed unless they reopen it.

## After grilling

- Change: run `/to-task` to file the settled plan as an issue, then `/pathable-engineering:orchestrate <issue URL>`.
- New plugin: run `/to-task`, which files one issue per pull request when the plugin needs more than one.

## Vocabulary

- Terms live in the skills that define them: the `orchestrate` skill and its `profile.md` (lead, role, reviewer,
  observer, profile, check pass, round, finding, core marker), the role skills, `grilling/planning-file.md` (planning
  file, design tree, frontier), `requirement-writing` (requirement) and `spec-writing` (spec, claim). `GLOSSARY.md` at
  the repository root holds terms that more than one plugin uses, once it exists.
- The skill that defines a term owns its naming. A glossary entry points to it and never redefines it.
- Example: "`orchestrate` calls the set of confirmed criteria the task, but you seem to mean the GitHub issue that
  holds it."

## Decisions

- A rule in a plugin: the skill or agent file that states it, changed through a task. The agent edits it once the
  person confirms the task.
- A company-wide engineering practice or principle: Company knowledge or the Decision log in Notion, as the
  `pathable-context` skill says. The agent writes Company knowledge and Decision log entries directly; changes to the
  entry page, principles or data boundaries are proposed to the repository owner.
- How this repository is developed (its checks, profile, workflow): the file under `.agents/` that owns it, changed
  through a task. A new check needs the repository owner's approval.
- One change's choice: that change's issue.

## Glossary writes

propose
