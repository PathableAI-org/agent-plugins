# Models and effort

Read this when you start a lookup, or when a result shows a role missed: a check failure, a blocking finding or
failed claim in implementer code, or a failed subagent run. Shared by the `orchestrate`, `orchestrate-epic`,
`orchestrate-milestone`, `epic-milestone`, `grilling` and `to-epic` skills.

## Roles

This table sets each role's model and effort. The plugin's agent definitions carry the same values in their
frontmatter. A profile may override a row with `models`; a repository agent that replaces a core role or
builds part of the task sets its own.

| Role | Model | Effort | Steps up |
| --- | --- | --- | --- |
| Lead | `opus` | `medium` | No; a person sets it |
| Implementer | `sonnet` | `low` | On a failed round, effort only: `medium`, then `high` |
| Checker | `sonnet` | `medium` | When a run did too little, once, to `high` |
| Code, scope and repository static reviewers | `opus` | `high` | No |
| Verifier and repository observers | `opus` | `medium` | When a run did too little, once, to `high` |
| Lookups | `haiku`, or `sonnet` when the lookup needs judgment | `low` | No |
| Epic session started by a milestone ([parallel delivery](parallel-delivery.md)) | `sonnet` | `medium` | No |
| Milestone review | `opus` | `high` | No |
| Epic-milestone session ([`epic-milestone`](../epic-milestone/SKILL.md)) | `sonnet` | `medium` | No; a person sets it |
| Draft session started by `epic-milestone` | `opus` | `high` | No |
| Milestone epic review | `opus` | `high` | No |

Name a model by its family (`opus`, `sonnet`, `haiku`), never by a version, in this table, a profile's `models`, an
agent definition and a session you start. By default, a family name selects that family's latest version. A subagent in
the same family as the lead runs on the lead's version instead, so a lead pinned to a version pins those subagents too.

Set effort explicitly. A person starts the lead session at its row, for example
`claude --model opus --effort medium`.

## Stepping up

Raise a role only when a result shows it needs more. First ask why the result missed:

| Cause | What it looks like | What you change |
| --- | --- | --- |
| The brief was wrong | Missing context, an unclear task, the wrong files named, the build left out | The brief or request; nothing else |
| It did too little | Skipped a file, skipped the build, stopped early, ignored a rule the brief stated | Effort, one step |
| It knew too little | The wrong approach, a misunderstanding of the system, the same mistake after effort was raised | You take the task back |

A run that errors or returns no usable reply shows none of these causes. Rerun it at the same setting.

## Which roles step up

- **The implementer** steps up on a failed round: a blocking finding or a failed claim in code it wrote, or the same
  check failure surviving two of its fixes. A different finding each round, or a failure it fixes, is ordinary work.
- **The checker** steps up only when a run did too little: it reports a check it did not run or stops early. Checks
  reported `not run` because an earlier stage failed, as [`role-checker`](../role-checker/SKILL.md#work) requires, are not too
  little. A failing check is a result about the code.
- **The verifier and observers** step up only when a run did too little: a claim left unobserved, or a result without
  the evidence its channel names. A failing claim is a result about the code.
- **Static reviewers** never change.

## The ladder

For the implementer, within the three review rounds before the [stop point](SKILL.md#stop-points):

1. `sonnet` at `low`.
2. `sonnet` at `medium`.
3. `sonnet` at `high`, the ceiling.
4. Past the ceiling, you take the task back, and the stop points apply.

A repository builder starts at the model and effort its own definition sets and keeps that model. It steps up by effort
alone, one step at a time, to `high`; a builder that starts at `high` or above starts at its ceiling.

Never step a role down within a task. Set a step with the Agent tool's `model` and `effort` parameters, and write it in
the round summary and the Evidence section, for example
`Step-up: implementer, round 2, did too little (skipped a file the brief named), sonnet/low → sonnet/medium`.
