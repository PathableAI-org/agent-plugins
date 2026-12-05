# Review

Read this at [Round](SKILL.md#round) steps 2 to 5.

## Selection

The code reviewer and the scope reviewer always run. Everything else runs when the profile's selection lists it:

- **`select.command`**: run it with `{base}`, `{head}` and `{task}` filled in. It prints JSON with a `required` array
  of role names. Paste the output in the round summary.
- **`select.table`**: a list of path globs, each with the roles it requires. A role is selected when any changed path
  matches one of its globs.

- **`select.task-properties`**: roles a property recorded on the task requires, such as a risk tier set on the issue.
  Read the property from the task; never set or lower it yourself to change the selection. Raise an understated one
  as the repository says.

Never decide by hand that a role is not needed. Selection can add roles between rounds but never drops one that has
already run on the task: a role that ran keeps reviewing what changes in its paths.

A selected reviewer with a `prepare` command gets it run by you first. If `prepare` exits with the profile's `skip`
exit code, record its verdict line as that round's evidence for the reviewer and do not start it.

## Requests

Pass these fields and nothing else. Reviewers read the local commits with `git diff <base>...<head>`; nothing has been
pushed. Pass full SHAs from `git rev-parse`.

Every reviewer, static or observer:

```text
base: <40-character base SHA>
head: <40-character local head SHA>
round: <n>
previous: <its own earlier findings with your answers, or none>
since: <40-character SHA it reviewed last round, or none>
```

Add these per role:

- **Scope reviewer**: `task: <path to the task file, or the issue URL, or the person's task text quoted verbatim>`.
- **Verifier**: `task` as above, `claims: <the numbered claims, each with its observation and evidence channel>`,
  `run instructions changed: <what, or none>`.
- **A repository reviewer**: `task` as above, plus each field in its `extra-fields`.
- **A core role the profile extends** with `request-extras`: those fields too.

## Findings format

Every reviewer replies with:

```text
closures: <for each previous finding: id, closed | still open, one line why>
findings:
  - id: <role prefix and number, such as CR-3>
    severity: blocking | advisory
    category: <the reviewer's category>
    location: <path:line, story, fixture or claim number>
    finding: <what is wrong, in one or two sentences>
    evidence: <the command, quote or observation that shows it>
escalation: <a design trade-off or a conflict between documented rules, or none>
```

Scope findings are always advisory. A verifier reports each claim as `established`, `failed` or `not observed`, with
its evidence; a failed or unobserved claim is a blocking finding.

## Clean loop

The loop is clean when:

- no finding is open as blocking;
- every scope finding is answered and every advisory finding is fixed or justified;
- when a verifier ran, its latest reply reports every claim `established`;
- every observer ran on the head you will push, or on a head whose later changes it could not affect;
- every check passed on the head you will push;
- every deleted, skipped or loosened check, change to protected evidence and new dependency in the diff has the
  person's answer, recorded in the Evidence section.

A blocking finding, fixed or justified, is closed only when the reviewer that raised it reports it closed.
