# Orchestration profile

Read this before [Start](SKILL.md#start), for the keys the profile sets, and when you write or change a profile.

Each repository that uses this skill keeps one profile at `.agents/orchestration.yml`. The profile is how a repository
adds its own reviewers and checks, and extends the core roles, without changing the loop. Paths in it are relative to
the repository root.

[profile-example.md](profile-example.md) shows a whole profile.

Every file a profile names is read by agents, so point it at guidance written for agents, such as files under
`.agents/`, not at documentation written for people. Agents read human documentation only when a task or a person asks.

## Keys

| Key | Required | What it sets |
| --- | --- | --- |
| `intake.input` | Yes | `task-file` or `issue`: what the loop's confirmed task is |
| `intake.guide` | Yes | The repository file that says how to turn an argument into a confirmed task |
| `checks.runner` | Yes | `lead` (you run the checks) or `checker` (a checker subagent runs them) |
| `checks.command` | One of these | The command that chooses and runs, or prints, the checks for the changed paths. Without `checks.stages`, one that runs them must run every check, even after one fails. `{base}` is filled in |
| `checks.routing` | One of these | Repository documents whose tables route checks by changed path or by task property, when no command chooses them |
| `checks.red-on-base` | No | The command that runs new or changed tests against the base, expecting red |
| `checks.stages` | No | Check stages from fast to slow, and which checks in a stage may run at once. Turns on staged passes and scoped fix rounds. See [Check stages](#check-stages) |
| `select.command` | One of these | Prints JSON `{"required": [roles]}` for `{base}`, `{head}` and `{task}` |
| `select.table` | One of these | A list of `{paths: [globs], roles: [roles]}` entries |
| `select.task-properties` | No | Roles a recorded task property requires, such as `{property: risk tier, value: High, roles: [verifier]}`. Used with a command or table |
| `select.predict` | No | The command for a prediction from expected paths at intake |
| `roles.<role>.addendum` | No | A file of repository rules a core role (`implementer`, `checker`, `code-reviewer`, `scope-reviewer`, `verifier`) reads beside its role skill. See [Extending a core role](#extending-a-core-role) |
| `roles.<role>.agent` | No | A repository agent that plays a core role in place of the plugin's agent. It preloads the same role skills |
| `agents` | No | Deprecated: the same as `roles.<role>.agent` for each role it maps. Still read; removed in a later minor version. A role it maps is a legacy copy that may not preload the role skills: skip the [core marker](SKILL.md#roles) check for it, and say in each round summary that it runs without the current core rules |
| `builders` | No | Repository builders and the skills their work needs, in order of precedence: each with `paths`, `when` or both, and `agent`, `skills` or both, and optional `extra-fields`. See [Adding a builder](#adding-a-builder) |
| `reviewers` | No | Repository reviewers: each with `agent`, `kind` (`static` or `observer`), and optional `paths`, `when`, `extra-fields`, `prepare` and `skip`. `paths` and `when` mean what they mean in a [`builders` entry](#adding-a-builder) |
| `test-gate` | No | Reviews that run after the tests are written and before the code: each with `agent`, and optional `paths`, `when` and `extra-fields`. Without it the loop has no gate. See [Adding a test gate review](#adding-a-test-gate-review) |
| `request-extras` | No | Extra request fields for a core role, by role |
| `brief-extras` | No | Extra implementer brief fields |
| `code-review-categories` | No | Deprecated: read as the code reviewer's addendum when `roles.code-reviewer.addendum` is not set |
| `models` | No | Overrides a role's model and effort, with each model [named by its family](models-and-effort.md#roles) |
| `merge` | Yes | `person` (a person approves and merges, or asks you to after approving the head), `routine-self-merge` or `plan-approved` (a pull request whose plan a person approved before work started, judged by [Plan approval](plan-approval.md)) |
| `merge-rules` | With `routine-self-merge` | The repository document that says which pull requests are routine, which need a person, any classes it names as person-only under plan approval, and any further vetoes. Optional with `plan-approved`, where the pull requests it classes as routine keep routine self-merge ([Approval](merging.md#approval)) |
| `plan-approval.mode` | No | With `plan-approved`: `off`, `shadow` or `on`, as [Modes](plan-approval.md#modes) says. Default `shadow` |
| `plan-approval.marker` | No | With `plan-approved`: the issue label that marks a plan the person approved. Default `merge:agent` |
| `plan-approval.person-only` | No | With `plan-approved`: extra [person-only classes](plan-approval.md#person-only-classes), each one line, added to the defaults |
| `merge-route` | No | `queue` (the default branch requires GitHub's merge queue; each lead enqueues its own) or `direct` (a merge pinned to the head SHA). Default `direct`. See [merging.md](merging.md#routes) and, for `queue`, [merge-queue.md](merge-queue.md) |
| `parallel.hot-spots` | No | Paths or globs that two issues delivered at once must not both change. See [parallel-delivery.md](parallel-delivery.md#when-to-parallelise) |
| `parallel.audit-checks` | No | Commands an epic audit or milestone review runs on the default branch |
| `size-limit` | Yes | When to stop and propose a split, such as `20 counted files` |
| `stop-points` | No | Extra stop points, each one line, with a document link where it has one |
| `evidence-extras` | No | Extra lines the Evidence section carries |
| `wrap-up` | No | A repository file to follow after the merge |
| `docs` | Yes | Owning documents: `git-workflow`, `pr-template`, and when a verifier may run, `verification-harness` and `evidence-channels` |

## What a profile cannot do

A profile adds to the loop. It cannot:

- remove the code reviewer, the scope reviewer, the check pass or a role the selection returns;
- let anything be pushed before the loop is clean;
- remove or loosen a [reason to ask](SKILL.md#reasons-to-ask), a [stop point](SKILL.md#stop-points-that-stay) or the
  [rules every loop keeps](SKILL.md#rules-every-loop-keeps);
- let a subagent post, commit or push;
- replace a core role with an agent that does not preload that role's skills, or loosen a role's rules through an
  addendum.
- remove a default [person-only class](plan-approval.md#person-only-classes) or an item of
  [plan approval](plan-approval.md#the-six-items).

## Extending a core role

The core roles' rules live in this plugin's role skills (`role-common` and one skill per role), so a change to them
reaches every repository with no copying. A repository extends a role in one of two ways, and never by copying a
role's rules into its own files.

1. **Addendum, the default.** Write the repository's rules for the role in one file, such as
   `.agents/roles/code-reviewer.md`, and name it as `roles.<role>.addendum`. The plugin's agent plays the role and
   reads the file. Use it for extra review categories, boundaries, input fields, reply lines and the repository's
   owning files.
2. **Own agent, only when frontmatter must differ.** Plugin agents ignore `hooks`, `mcpServers` and `permissionMode`,
   and their tools, model and effort are fixed. When a role needs one of those to differ, write an agent in the
   repository's `.claude/agents/` and name it as `roles.<role>.agent`. Its frontmatter preloads the role skills:

   ```yaml
   skills:
     - pathable-engineering:role-common
     - pathable-engineering:role-code-reviewer
   ```

   Its body holds only the additions, as an addendum would. Keep `Skill` in its `tools`, or tell it in its body to
   stop when the role skills are not in its context. An addendum can still be named beside it.

An addendum or a repository agent may add input fields, categories, boundaries, reply lines and owning files, and may
make a rule stricter. It may not remove a core input field or reply line, drop a category, loosen a boundary or change
the [core marker](SKILL.md#roles). Write rules in the addendum itself: state each rule rather than sending the agent to
documentation written for people, and leave the reasons to that documentation.

Fields an addendum adds still reach the role only through `request-extras` or `brief-extras`, which tell the lead to
send them.

## Adding a builder

A repository declares each specialist builder, and each skill a kind of work needs, as an entry under `builders`. An
entry has these fields:

| Field | Required | What it sets |
| --- | --- | --- |
| `paths` | `paths`, `when` or both | Globs matched against the files the task changes |
| `when` | `paths`, `when` or both | One sentence describing a type of task that paths do not pin down, which the lead answers yes or no |
| `agent` | No | Who builds the matching work: an agent in the repository's `.claude/agents/`, a plugin's agent by its qualified name, or `lead`. An entry with no `agent` only adds its `skills` to whichever builder does the matching work |
| `skills` | Without `agent` | The skills the builder loads before it edits, a plugin's by its qualified name |
| `extra-fields` | No | Extra brief fields for the entry's `agent` |

Several entries may apply to one task. Put a narrower entry before a wider one that covers the same work.
[specialists.md](specialists.md) says how the lead [matches](specialists.md#match) the entries and
[assigns](specialists.md#assign) the work, and what `roles.implementer.agent` still builds.

A builder agent preloads `role-common` and `role-implementer`, which define its brief, boundaries, reply and
`core: role-implementer` marker. Its own file repeats none of that: it holds only its stack's knowledge and any fields
the agent adds.

```yaml
---
name: <builder>
description: Builds <its stack> from the lead's brief in the orchestrate loop. Pass only the brief fields.
tools: Read, Edit, Write, Grep, Glob, Bash, Skill
model: sonnet
effort: low
skills:
  - pathable-engineering:role-common
  - pathable-engineering:role-implementer
---

You play the implementer role in the `orchestrate` loop, so your entry under `roles` in the profile is `implementer`:
read its addendum. If `role-common` or `role-implementer` is not in your context, load it with
the Skill tool first; if you cannot, reply only `core rules not loaded` and stop.

<What the agent needs to know about its stack, and any `extra-fields` it takes.>
```

Set `model`, [named by its family](models-and-effort.md#roles), and `effort` in it, and keep `Skill` in its `tools`,
which it needs to load the brief's `skills`.

## Adding a reviewer

1. Write a read-only agent definition in the repository's `.claude/agents/`. Preload `pathable-engineering:role-common`
   in its `skills`, which defines the [fields every reviewer receives](../role-common/SKILL.md#reviewer-request), the
   boundaries, the [findings format](review.md#findings-format) and the marker. Its body repeats none of that: it holds
   the reviewer's own scope, the `core: role-common` marker and what each of its `extra-fields` means. `task` is a
   shared field, so it needs no entry in `extra-fields`. For an agent that takes `stated-claims`, list that field there:
   the lead fills it as [Stated claims](review.md#stated-claims) says.
2. Add it under `reviewers` with its `kind`. A **static** reviewer reads the diff beside the code and scope reviewers.
   An **observer** looks at the built or running head, after static review is clean.
3. Say when it runs: give the entry `paths`, `when` or both, add it to what `select.command` can print, or add a
   `select.table` entry. Any one of these is enough to select it.
4. If it needs work done first, such as screenshots, give it a `prepare` command and the exit code meaning no review is
   needed as `skip`.

## Adding a test gate review

A `test-gate` entry names an agent that judges tests before the code exists. [test-gate.md](test-gate.md) says when the
gate runs, what blocks and how it clears.

1. Use an agent that keeps the rules in [Adding a reviewer](#adding-a-reviewer) step 1 and also takes the [gate's
   request](test-gate.md#gate-round). It works from the `files` as they are on disk, and it makes
   any copy it runs code in outside the repository.
2. Give the entry `paths`, `when` or both, which mean what they mean in a [`builders` entry](#adding-a-builder), to
   narrow it. With neither, it applies whenever the task adds or changes a durable test.
3. List the agent under `reviewers` as well when it also has work to do once the code exists.

## Adding a check

Add it to what `checks.command` runs or prints for the paths it covers. A check is never chosen by the lead's judgment
on a given task.

## Check stages

`checks.stages` is a list of stages, fastest first. Each stage has:

- `checks`: the checks it holds, each a command as `checks.command` prints it or `checks.routing` routes it, or a
  pattern with `*` matching such commands;
- `together`: `true` when the stage's checks are independent and may run at once. Default `false`: they run one after
  another.

A chosen check that no stage matches runs in a last stage of its own, in order. A check matching two stages belongs
to the first. Stages sort the checks the command or routing chooses; they never choose, add or drop one. A
`checks.command` that runs the checks itself instead of printing them is one check to the stages, so use stages with a
printing command or with routing.

Setting `checks.stages` also states that `checks.command` or `checks.routing` chooses the right checks for any
`{base}` on the branch, which [scoped fix rounds](build.md#scoped-fix-rounds) rely on. Without the key, every pass
is a full pass, as [build.md](build.md#without-stages) says.
