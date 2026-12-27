# Planning

This is the planning file the `pathable-engineering` planning skills read (`grilling`, `grill-me`, `grill-with-docs`,
`domain-modeling`, `to-epic` and `to-tickets`). The skills hold the method; this file holds what is specific to
agent-plugins. Links are relative to `.agents/`.

## Plans

### Delivery

A change to one or more existing plugins, or to how this repository is developed.

1. **Outcome** and **Consumer**: what an agent will do differently, in which repositories, and why the person wants it.
   Everything else depends on it.
2. **Scope** and **Out of scope**: the plugins and rules that change. Read those files and
   [plugin-rules.md](plugin-rules.md) before recommending. Recommend where each new rule lives, in one file only.
3. **Dependencies**: what blocks starting, kept apart from what blocks release.
4. **Consumer follow-ups**: which repositories in [the consumers list](orchestrate.md#consumers) the change reaches,
   whether it breaks a name they use, and what each has to do.
5. **Version change**: recommend patch, minor or major for each plugin, as [Versions](git-workflow.md#versions) says.
6. **Implementation approach**: what is reused, and any ordering, migration or rollback concern. Recommend a split when
   the change passes the `size-limit` in [the profile](orchestration.yml).
7. **Verification**: what shows each outcome: the check script, a scenario a fresh reader answers from the files, or
   [a trial](#issues). Then whether any new scenario is durable.
8. **Protected scenarios**: the scenario IDs whose expected answers the change alters on purpose, with the new answers.

**Completion evidence** follows from the earlier answers; confirm it last.

### New plugin

A new plugin in this marketplace.

1. **Outcome** and **who uses it**: the practice it carries and the repositories that will enable it.
2. **Boundary**: why it is a new plugin rather than skills in an existing one, and its dependencies on other plugins.
3. **Skills and agents**: each one's name, trigger description and job, and which is the workflow a person runs.
4. **Repository file**: what a consumer adds to use it (a section of `.agents/planning.md`, a profile key or its own
   convention file), with its fields.
5. **Verification**, as for a delivery. A new plugin starts at version `0.1.0`.

## Seeding from an issue

Treat an issue's body as seed. Treat a comment from the repository owner as fixed unless they reopen it.

## After grilling

- Delivery and new plugin: run `/pathable-engineering:to-epic`. When the plan needs more than one pull request, run
  `/pathable-engineering:to-tickets <epic URL>` next. Then deliver it: `/pathable-engineering:orchestrate <issue URL>`
  for an epic that fits one pull request, or `/pathable-engineering:orchestrate-epic <epic URL>` for one with child
  issues.

## Issues

- **Labels**: none, apart from the plan-approval marker the profile names.
- **Risk tiers**: none.
- **Slice layers**: the rule in its skill or agent file, the files that link to or repeat its terms, its scenarios, and
  the `README.md` row.
- **Trials**: a change to what a lead, a role or a reviewer does needs a one-off trial with fresh agents, named under
  Verification. A change that only moves or rewords text needs one only when its epic asks for it.
- **Wording**: the repository is public. Leave out private details, client and partner names, and anything from Notion
  beyond what the person says may be public.
- **Template additions**: three sections, in both the epic and the child issue template. A child issue holds only its
  own part.

| Heading | Follows, in an epic | Follows, in a child issue | Guidance comment |
| --- | --- | --- | --- |
| `## Version change` | `## Out of scope` | `## What to build` | `<!-- Each plugin that changes, with its current version and its new one; or none. -->` |
| `## Protected scenarios` | `## Verification` | `## Acceptance criteria` | `<!-- The scenario IDs whose expected answers this change alters on purpose, each with its new answer; or none. Every other expected answer is protected. -->` |
| `## Consumer follow-ups` | `## Protected scenarios` | `## Protected scenarios` | `<!-- What each consumer repository has to do once this is merged; or none. -->` |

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
