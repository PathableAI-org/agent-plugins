# Orchestration profile

Each repository that uses this skill keeps one profile at `.agents/orchestration.yml`. The profile is how a repository
adds its own reviewers and checks without changing the loop. Paths in it are relative to the repository root.

## Keys

| Key | Required | What it sets |
| --- | --- | --- |
| `intake.input` | Yes | `task-file` or `issue`: what the loop's confirmed task is |
| `intake.guide` | Yes | The repository file that says how to turn an argument into a confirmed task |
| `checks.runner` | Yes | `lead` (you run the checks) or `checker` (a checker subagent runs them) |
| `checks.command` | One of these | The command that chooses and runs, or prints, the checks for the changed paths. `{base}` is filled in |
| `checks.routing` | One of these | Repository documents whose tables route checks by changed path or by task property, when no command chooses them |
| `checks.red-on-base` | No | The command that runs new or changed tests against the base, expecting red |
| `select.command` | One of these | Prints JSON `{"required": [roles]}` for `{base}`, `{head}` and `{task}` |
| `select.table` | One of these | A list of `{paths: [globs], roles: [roles]}` entries |
| `select.task-properties` | No | Roles a recorded task property requires, such as `{property: risk tier, value: High, roles: [verifier]}`. Used with a command or table |
| `select.predict` | No | The command for a prediction from expected paths at intake |
| `agents` | No | Maps a core role (`implementer`, `checker`, `code-reviewer`, `scope-reviewer`, `verifier`) to a repository agent |
| `reviewers` | No | Repository reviewers: each with `agent`, `kind` (`static` or `observer`), and optional `extra-fields`, `prepare` and `skip` |
| `request-extras` | No | Extra request fields for a core role, by role |
| `brief-extras` | No | Extra implementer brief fields |
| `code-review-categories` | No | A repository document listing code-review categories beyond the shared ones |
| `models` | No | Overrides a role's model and effort |
| `merge` | Yes | `person` (a person approves and merges, or asks you to after approving the head) or `routine-self-merge` |
| `merge-rules` | With `routine-self-merge` | The repository document that says which pull requests are routine |
| `size-limit` | Yes | When to stop and propose a split, such as `20 counted files` |
| `stop-points` | No | Extra stop points, each one line, with a document link where it has one |
| `evidence-extras` | No | Extra lines the Evidence section carries |
| `wrap-up` | No | A repository file to follow after the merge |
| `docs` | Yes | Owning documents: `git-workflow`, `pr-template`, and when a verifier may run, `verification-harness` and `evidence-channels` |

## What a profile cannot do

A profile adds to the loop. It cannot:

- remove the code reviewer, the scope reviewer or the check pass;
- let anything be pushed before the loop is clean;
- loosen a [stop point](SKILL.md#stop-points) or the [rules every loop keeps](SKILL.md#rules-every-loop-keeps);
- let a subagent post, commit or push.

## Adding a reviewer

1. Write the agent definition in the repository's `.claude/agents/`. It is read-only, accepts the
   [common request fields](review.md#requests) plus its `extra-fields`, and replies in the
   [findings format](review.md#findings-format).
2. Add it under `reviewers` with its `kind`. A **static** reviewer reads the diff beside the code and scope reviewers.
   An **observer** looks at the built or running head, after static review is clean.
3. Make the selection list it: add it to what `select.command` can print, or add a `select.table` entry.
4. If it needs work done first, such as screenshots, give it a `prepare` command and the exit code meaning no review is
   needed as `skip`.

## Adding a check

Add it to what `checks.command` runs or prints for the paths it covers. A check is never chosen by the lead's judgment
on a given task.

## Example

```yaml
intake:
  input: issue
  guide: .agents/skills/orchestrate/SKILL.md
checks:
  runner: checker
  command: node scripts/task-checks.mjs --base {base} --print
  red-on-base: node scripts/red-on-base.mjs --base {base}
select:
  command: node scripts/select-reviewers.mjs --base {base} --head {head}
reviewers:
  - agent: visual-reviewer
    kind: observer
    extra-fields: [capture, previous capture]
    prepare: node scripts/visual-capture.mjs --base {base} --head {head} --classify
    skip: 3
merge: routine-self-merge
merge-rules: docs/engineering/git-workflow.md#merge-timing
size-limit: one reviewable pull request
docs:
  git-workflow: docs/engineering/git-workflow.md
  pr-template: .github/pull_request_template.md
  verification-harness: docs/engineering/verification-harness.md
  evidence-channels: docs/engineering/verification-harness.md
```
