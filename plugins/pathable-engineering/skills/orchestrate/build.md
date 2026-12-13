# Build

Read this at [Round](SKILL.md#round) step 1.

## What you keep

You diagnose and decide: read the task and the failing checks, settle the approach within the task's scope, and write
the brief. The implementer edits and builds. The check pass runs the checks, so the context that wrote the code never
chooses or judges them. You keep the pull request body and the answers to findings.

Delegate everything else, with three exceptions, each named in your round summary and on the Evidence section's
`Lead edits:` line:

- a change that is prose only (documentation, skill or agent-definition text), whose brief would be as long as the prose;
- an edit so small that its brief would be at least as long as its diff;
- a task you take back at any rung of [the ladder](models-and-effort.md#the-ladder).

What you write still goes through the check pass and is reviewed like any other change.

## Digest

Keep one digest per task in your scratchpad: the owning documents and anchors, the files involved, the settled decisions
and short quoted excerpts. It points to a rule or quotes it, never paraphrases it. Only the implementer brief carries it,
as `context`. Never pass it to the checker or a reviewer: it carries your reasoning.

## Implementer brief

```text
branch: <checked-out branch>
task: <bounded behavior to implement>
files: <files to change or add>
constraints: <owning docs, public contracts and explicit exclusions>
durable tests: <the tests the confirmed task marks durable, each with the claim it protects; or none>
protected: <the confirmed claims and the existing tests, fixtures, snapshots and scenarios the task must keep; or none>
build: <build command to run before replying, or none>
context: <path to the digest>
quick checks: <fast, targeted commands the implementer may run, or none>
earlier work: <files holding uncommitted changes, each with keep, rework or remove; or none>
report: <the check failures this task must still fix, quoted as written; or none>
```

Fill `durable tests` and `protected` from the confirmed task, never from the diff. When the task cites spec claim
IDs, list them in `protected` and `constraints`, name the spec files in `constraints`, and tell the implementer to
derive the code from them as the `spec-writing` skill's from-spec-to-code reference maps it. The verifier request
carries the same claim IDs. Add the profile's `brief-extras`
fields after these. `quick checks` are lint or format checks on the changed files or one test file, never a full suite. When a change needs
a changeset or other release note the repository requires, whoever writes the code writes it: put it in `files`.

When a fresh implementer starts on a tree that still holds uncommitted work, leave it in place and say under
`earlier work` what to do with each file. Under `report`, pass only failures that still apply.

## Resume or start fresh

Run one implementer at a time, and run the check pass only after it has replied. Resume an implementer only if the tree
is as it last saw it, apart from your commit of its own changes. Resume it for follow-up on the same task, including
fixes for a check report and answers to its questions. Start a fresh one with a fresh brief when the task changes, when
a failure makes you rewrite the brief, when you step it up (never resume the one that gave up), or after about three
resumes.

## Check pass

The profile's `checks` decides who runs the checks and how they are chosen. Never compose the list of checks by hand
when the profile names a command that chooses them. With `checks.routing` instead, take every command those documents
route for the changed paths and the task's recorded properties, row by row, and list them in the request in order.

- **`runner: lead`.** Run `checks.command` yourself on the tree you will commit, in the background with its output in
  a file, once per pass. It must run every check even after one fails.
- **`runner: checker`.** Start a new `checker` for every pass, never a resumed one, with the
  [check request](#check-request).

Either way, when the work adds or changes a check at an agreed seam (a contract, fixture, unit or behavior test), run
`checks.red-on-base` on the new or changed test paths only. A result other than red on the base is a failed check.
Work with no behavior change says "not applicable" with a reason and runs those checks expecting green.

### Check request

```text
branch: <checked-out branch>
checks: <the commands checks.command prints, or every command the repository routes for the changed paths, in order>
red on base: <the red-on-base command and paths, or not applicable: <reason>>
```

Leave out the task, the brief, the implementer's reply and any expected result.

## When a check fails

Pass the report as written to the implementer [Resume or start fresh](#resume-or-start-fresh) calls for. Never tell
it to change the failing test or relax the check; if you judge the test wrong by the task text, that is a change to the
definition, and the [stop points](SKILL.md#stop-points) apply. When the
failure shows the brief or the design was wrong, settle it and rewrite the brief. When the same failure survives two of
the implementer's fixes, [step it up](models-and-effort.md#stepping-up). Then run the check pass again.

## When the implementer reports a conflict

A conflict is the implementer doing its job. Read the task text, the test or claim and the line it names. If the brief
was wrong, rewrite it. If the test, fixture or claim is wrong, or both readings are possible, settle it yourself when
you have a recommendation you would defend and settling it weakens no check and keeps every confirmed criterion as
written; record it under `Decided without asking`. Otherwise it is a [reason to ask](SKILL.md#reasons-to-ask) or a
[stop point](SKILL.md#stop-points-that-stay): stop for the person with both readings and your recommendation, and
record the answer on the Evidence section's `Test changes:` line.
