# Build

Read this at [Round](SKILL.md#round) step 1.

## What you keep

You diagnose and decide: read the task and the failing checks, settle the approach within the task's scope, and write
the brief. The implementer edits and builds. The check pass runs the checks, so the context that wrote the code never
chooses or judges them. You keep the pull request body and the answers to findings.

Delegate everything else, with four exceptions, each named in your round summary and on the Evidence section's
`Lead edits:` line:

- a change that is prose only (documentation, skill or agent-definition text), whose brief would be as long as the prose;
- an edit so small that its brief would be at least as long as its diff;
- a part whose `builders` entry names `lead` ([specialists.md](specialists.md#assign));
- a task you take back at any rung of [the ladder](models-and-effort.md#the-ladder).

What you write still goes through the check pass and is reviewed like any other change.

## Digest

Keep one digest per task in your scratchpad: the owning documents and anchors, the files involved, the settled decisions
and short quoted excerpts. It points to a rule or quotes it, never paraphrases it. Only the implementer brief carries it,
as `context`. Never pass it to the checker or a reviewer: it carries your reasoning.

## Implementer brief

[`role-implementer`](../role-implementer/SKILL.md#request) defines the brief's fields. Before you write the first one,
read that Request section and no more of the file. Then fill it like this:

- `durable tests` and `protected` come from the confirmed task, never from the diff. `durable tests` lists the tests the
  task marks durable. Name each by the rule it protects, with its accepted claim ID or its consumer, never by the number
  of a verification claim alone.
- When the task cites accepted claim IDs, list them in `protected` and `constraints`, and name in `constraints` the spec
  files or requirements that hold them. For a spec, also tell the implementer to derive the code from it as the
  `spec-writing` skill's from-spec-to-code reference maps it. The verifier request carries the same claim IDs.
- `skills` come from the profile's `builders` entries, and `context` is the path to the [digest](#digest).
- `quick checks` are lint or format checks on the changed files or one test file, never a full suite.
- When a change needs a changeset or other release note the repository requires, whoever writes the code writes it: put
  it in `files`.
- The profile's `brief-extras` fields go after the others.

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

- **`runner: lead`.** Run the chosen checks yourself on the tree you will commit, once per pass, by the steps under
  [Work in `role-checker`](../role-checker/SKILL.md#work). `checks.command` is the one check when it runs the checks
  itself.
- **`runner: checker`.** Start a new `checker` for every pass, never a resumed one, with the
  [check request](#check-request).

Either way, when the work adds or changes a check at an agreed seam (a contract, fixture, unit or behavior test),
`red on base` is `checks.red-on-base` on the new or changed test paths only. Work with no behavior change says "not
applicable" with a reason. So does a change that commits [tests before their code](#tests-before-their-code), for the tests marked as expected failures.

### Tests before their code

A task may deliver only tests, with the types and signatures they need and no behaviour. The rule that a commit needs
every check to pass still holds, so what it may merge depends on the test:

- **A test that passes already,** such as a type test for a type the task adds, is committed as it is.
- **A test that fails until the code is built** is committed only when its stack can record an expected failure: the test
  still runs, passes the check while it fails, and fails the check once the code is right. The stack's own skill, or the
  repository's guidance, says how. Before it is marked, whoever writes it sees it fail because the behaviour is
  missing. A skipped test is not an expected failure.
- **Where the stack has no such mark,** the test lands with its code, in the task that builds it. Leave it out of a
  tests-only task. When a confirmed criterion needs it there, stop (`criterion-cannot-hold`).

The task that builds the code takes the mark off and leaves the assertions as they are. Name each mark to take off in the
brief's `task`, and under `protected` name what those tests assert, not the whole file. Report what waits for its code as pending in the pull request, never as covered.

### Without stages

With no `checks.stages`, every pass is a full pass. Each later pass, including one for an answer to findings or an
advisory fix, runs every chosen check again. Nothing is carried forward.

### Staged passes

With `checks.stages`, sort the chosen checks into the profile's stages, from fast to slow, as
[profile.md](profile.md#check-stages) says, keeping the order the command or routing gave them within a stage. Never
move a check to another stage or drop one by judgment.

A check reported `not run` is not passed. Fix the failure that stopped the pass, then run it again from the first stage.

### Scoped fix rounds

With `checks.stages`, a **full pass** runs every check chosen for the whole task diff (`{base}` is the branch's base).
Once a full pass has passed every chosen check on a commit, each later pass on the branch is a **fix round**, such as
the pass for an answer to findings or for an advisory fix:

- Choose the fix round's checks the way the profile chooses any pass, for the fix diff: run `checks.command` with
  `{base}` set to the commit of that last full pass, or take what `checks.routing` routes for the paths changed since
  it plus every check it routes for the task's recorded properties. Never add or drop a check by your own judgment of what the fix could affect.
- Run only those checks, in their stages. Carry every other chosen check's result forward from that full pass.
- When a fix round's check fails, fix it and run the fix round again from the same full pass.

A commit needs every check chosen for the whole task diff either passed in this pass on the exact tree you commit, or
carried forward from the last full pass. Run a full pass again, not a fix round, after merging the default branch in, when
the branch's base changes, or when the profile's stages or checks command change on the branch. Red on base runs as
above in a fix round too, for the tests the fix diff adds or changes.

Record the commit of the full pass and the checks carried forward on the Evidence section's `Carried forward:` line.

### Check request

[`role-checker`](../role-checker/SKILL.md#request) defines the fields. Before you write the first request, read that
Request section and no more of the file. Then fill it like this:

- `checks` holds the commands `checks.command` prints, or every command the repository routes for the changed paths,
  in order.
- `stages` holds them sorted as [Staged passes](#staged-passes) says, or `none` without `checks.stages`.
- `red on base` is as [Check pass](#check-pass) says.
- In a fix round, `checks` and `stages` hold only the checks chosen for the fix diff; you keep the carried-forward
  results.

Leave out the task, the brief, the implementer's reply and any expected result.

## When a check fails

Pass the report as written to the implementer [Resume or start fresh](#resume-or-start-fresh) calls for. Never tell
it to change the failing test or relax the check; if you judge the test wrong by the task text, that is a change to the
definition, and the [stop points](SKILL.md#stop-points) apply. When the
failure shows the brief or the design was wrong, settle it and rewrite the brief. When the same failure survives two of
the implementer's fixes, [step it up](models-and-effort.md#stepping-up). Then run the check pass again.

## When the implementer reports a conflict

A conflict is the implementer doing its job. Read the task text, the test or claim and the line it names. If the brief
was wrong, rewrite it. A problem in the text of a claim that tests cite is a [claim problem](review.md#claim-problems),
and so is a missing claim it reports under Open. If the test, fixture or numbered claim is wrong, or both readings are
possible, settle it yourself when you have a recommendation you would defend and settling it weakens no check and keeps
every confirmed criterion as written; record it under `Decided without asking`. Otherwise it is a [reason to
ask](SKILL.md#reasons-to-ask) or a [stop point](SKILL.md#stop-points-that-stay): stop for the person with both readings
and your recommendation, and record the answer on the Evidence section's `Test changes:` line.
