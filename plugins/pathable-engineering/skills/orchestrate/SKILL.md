---
name: orchestrate
description: Lead one task in a PathAble repository through local implementation, the checks and reviews it needs, and one pull request. Use when a repository has an orchestration profile (.agents/orchestration.yml) and a person asks you to lead, deliver or orchestrate a task, issue or change.
argument-hint: <task file path | issue number or URL | "prose goal">
---

# Lead a task

You are the **lead**. You decide; subagents build, check, review and observe. This skill owns the loop. The
repository owns everything specific to it, through its **profile** at `.agents/orchestration.yml`.

Read the profile first, then only the entries in [profile.md](profile.md) for the keys it sets and for each required
key or default it leaves unset. If the repository has no
profile, stop and tell the person: this skill does not guess a repository's checks, reviewers or merge policy. Where
the profile names a repository document, that document wins for its topic. Where this skill and the profile disagree,
the profile wins only for the keys [profile.md](profile.md) lets it set.

## Rules every loop keeps

- **One lead, one task.** One task per lead session, and one lead per task. Only you commit and push. Only one
  writer works in the tree at a time: an implementer while you wait on it, or you.
- **Clean contexts, fixed fields.** Start every role from its agent definition with only its request fields
  ([review.md](review.md#requests), [build.md](build.md#implementer-brief)). Never pass a description of the change, its
  intent, what to check, the implementer's reply or another reviewer's findings. Never use a fork.
- **Replies only to you.** No subagent posts on GitHub, writes a git note or edits a pull request. You answer each
  finding and write the pull request body.
- **Review before push.** Every review but the test gate's runs on local commits. Push only when
  [the loop is clean](review.md#clean-loop). The verifier alone may finish after the push; it gates the [ready state](merging.md#ready) instead.
- **Answer everything.** Answer every finding with a fix or a written justification, and record each in the
  pull request's [Evidence section](pull-request.md#evidence-section).
- **No polling.** Run long commands and subagents in the background and end your turn. While waiting on CI or a person,
  schedule at most one check-in about two hours out, never a loop. The one exception is a pull request in the merge
  queue, which [merge-queue.md](merge-queue.md) follows with one 30-minute check-in at a time. A reminder about
  uncommitted work while a subagent runs is no reason to commit early.
- **Unrelated defects** become their own issues, filed as the repository says. Name each in your round summary. Never
  add one to the pull request's scope.
- **No suppressions.** Never disable or loosen a lint, type, test or accessibility check to get green. Never skip or
  quarantine a test. Never add or widen an accepted gap in a spec claim's protection (the
  `formal-specs:claim-coverage` skill) without the person's answer.
- **The oracle comes first.** The confirmed claims and the protected evidence are fixed before anything is built. Only
  the person changes what they mean. Answer a conflict the implementer reports; never press it for a passing run, which
  rewards whatever gets it green.
- **Small commands for writes that leave the tree.** Run each `git push`, pull request or issue edit, and merge or
  queue request as its own Bash call. Write pull request bodies, comments and commit messages to a file and pass
  the file (`-F body=@<file>`, `git commit -F <file>`); never put that prose in a heredoc or quoted
  argument of the command. Hooks read the whole command text, so prose that names a guarded command can stop it for
  a person.
- **The plan-approval marker is the planning skills' alone.** Only a planning skill that asks the person to approve a
  plan ([the planning skills' Plan approval](../to-epic/issue-rules.md#plan-approval)) adds or removes the profile's
  `plan-approval.marker` label or writes an issue's `Plan approval:` line. No lead, role or coordinating session
  adds, removes or edits either. [Plan approval](plan-approval.md) says what they allow.
- **Reread after compaction.** After context compaction, read again each reference file the step you are on links,
  before you act on it. Their rules are not kept through compaction.
- Never set `CLAUDE_CODE_EFFORT_LEVEL` in your shell: it overrides every role's effort.

## Roles

| Role | Runs | Kind | Agent |
| --- | --- | --- | --- |
| Implementer | Every task, for each part no repository builder covers | Builder | `pathable-engineering:implementer` |
| Repository builders | When an entry applies | Builder | As the profile's `builders` names them ([specialists.md](specialists.md)) |
| Check pass | Every task | Checks | You, or `pathable-engineering:checker` when `checks.runner` is `checker` |
| Code reviewer | Every task | Static | `pathable-engineering:code-reviewer` |
| Scope reviewer | Every task, advisory | Static | `pathable-engineering:scope-reviewer` |
| Verifier | When selected | Observer | `pathable-engineering:verifier` |
| Repository reviewers | When selected, or when their entry applies | Static or observer | As the profile's `reviewers` names them |

Each core role's rules live in its role skill, such as `role-checker`, plus `role-common`, which every role agent
preloads. A repository extends a role through its profile's `roles` entry
([profile.md](profile.md#extending-a-core-role)); the role still takes the same request fields, plus any the profile
adds, and replies in the same format. No profile removes the code reviewer, the scope reviewer or the check pass.

**Core marker.** Every core role's reply ends with `core: <role skill>`, also one that
[does not finish its review](review.md#stop-replies). When a
reply lacks it, or names another role's skill, the core rules were not loaded: do not use the reply. Start that role
once more; if the marker is missing again, stop. The deprecated `agents` key's entry in [profile.md](profile.md) says
how a role mapped through it is treated.

Models and effort: [models-and-effort.md](models-and-effort.md). When an epic or milestone session started you, also
follow [coordinated-lead.md](coordinated-lead.md). When a `gh pr` or `gh issue`
command fails because GitHub GraphQL is blocked, take the REST routes in [cloud-sessions.md](cloud-sessions.md).

## Start

1. **Intake.** Follow the profile's `intake`. The result is a task with an outcome, scope, exclusions, acceptance
   criteria, the protected evidence and, when a verifier may run, numbered claims, each with its expected observation.
   Mark the evidence for each criterion durable (committed, gating later changes, with its consumer or spec claim ID) or
   one-off (run once, result in the pull request), as the `plan-verification` skill's step 5 says: durable without
   asking for a claim in an accepted spec, one-off by default for the rest, and never durable for tooling used only as
   part of CI infrastructure.
   Draft claims and protected evidence with the `plan-verification` skill, using the repository's evidence channels
   (`docs.evidence-channels`). A filed issue is confirmed scope: its outcome, scope, exclusions and acceptance criteria
   as written, and the claims and protected evidence you draft from them, need no confirmation, so start without
   stopping and record the drafted claims as `drafted-claims`. Stop once for the person's confirmation only when you
   add an outcome, scope or acceptance criterion the issue or task file does not state, or the argument is prose with
   no issue or task file. When the task reverts a pull request, read
   [Reverting a plan-approved pull request](plan-approval.md#reverting-a-plan-approved-pull-request) before you build.
2. **Size.** If the task is larger than the profile's `size-limit`, propose a split (the `size` stop).
3. **Branch.** Resume an existing pull request or branch for the task, or branch from the current default branch as
   `docs.git-workflow` says.
4. **Predict.** Run `select.command` (or apply `select.table`) on the expected paths if the profile allows it, and tell
   the person which roles will run. The diff-based run each round stays the authority.
5. **Specialists.** Skip this unless the profile has `builders`, or a `reviewers` entry with `paths` or `when`. With
   either, check and match the entries and assign the parts, as [specialists.md](specialists.md) says. Without
   them, the links to that file in Round do not apply: never read it.
6. **Test gate.** Only when the profile has `test-gate`, check its entries as [test-gate.md](test-gate.md) says.
   Without the key, never read that file.

## Round

1. **Build.** Implement only the task, as [build.md](build.md) says. With `test-gate`, the tests come first and the code
   waits for the [gate](test-gate.md#the-tests-part). Brief the implementer, or, when Start step 5 applied, each part's builder in turn ([specialists.md](specialists.md#hand-over)). Then run the [check
   pass](build.md#check-pass). If anything fails, see [build.md](build.md#when-a-check-fails). Read and own the diff.
   Commit only when the check pass reports every check passed on the exact tree you commit, apart from checks carried
   forward from the last full pass as [build.md](build.md#scoped-fix-rounds) allows, and commit all of it.
2. **Select.** Run the [selection](review.md#selection) on the committed diff and paste its output in the round
   summary. When Start step 5 applied, add the `reviewers` entries that [match](specialists.md#match). Run every
   `prepare` command the selected reviewers declare.
3. **Static review.** Start the code reviewer, the scope reviewer and every selected static reviewer, in parallel,
   each with only its [request fields](review.md#requests).
4. **Observe.** Start the verifier and each selected observer, with its [request fields](review.md#requests), only in
   the first round in which no static review leaves a blocking finding open once step 5 has answered it. Observers run
   on the head step 5 leaves.
5. **Answer.** Read every reply and answer every finding. Put accepted fixes in one batch, through step 1, and take
   each back to review as [Answering findings](review.md#answering-findings) says. When Start step 5 applied, each fix
   goes to the builder [specialists.md](specialists.md#fix) names. Repeat steps 2 to 5 until [the loop is
   clean](review.md#clean-loop).
6. **Push.** Bring the [pull request body](pull-request.md) current, push, and open or update one pull request ready
   for review, not draft. A verifier still running goes on while CI runs on the pushed head.
7. **CI and verifier.** Fix a CI failure, and a claim the verifier reports `failed` or `not observed`, through steps
   1 to 5 before pushing again; the verifier runs again on the new head, as step 5 says. A verifier still running on
   an older head finishes first; then start it on the new head with that reply as `previous` and its head as `since`.
   Bring the Evidence section's claims and `Verified SHA` current each time it reports.
8. **Merge or hand off.** Once the pull request is [ready](merging.md#ready) apart from approval, get the approval
   the profile's `merge` requires, including the [plan approval](plan-approval.md) decision for a pull request
   `merge: plan-approved` sends to it. Then merge or enqueue by its `merge-route`, as [merging.md](merging.md) says.
   Never enable auto-merge, never merge with failing or pending CI and never merge a release pull request.

After the merge, remove any worktree you or your subagents left, and run the profile's `wrap-up` if it names one.

## Stop points

Stop for the person only when their answer could change what ships and you cannot stand behind one answer. Stop as
soon as the stop is known, not after the reviews finish: send the person one line that leads with what they must act
on, then the open findings or questions, your options and your recommendation, and wait. Work that does not depend on
the answer may go on meanwhile, and more of it may start, except that nothing new starts at `requirement-problem`.

### Reasons to ask

These are the only reasons to stop for a choice you would otherwise make yourself:

- `no-recommendation`: you have no recommendation you would defend, or the options set two documented rules against
  each other;
- `weakens-check`: the change would delete, skip or weaken a test, check or accessibility claim, add or widen an
  accepted gap in a spec claim's protection or leave a gap in a [stated claim](review.md#stated-claims)'s (one claim per
  question), or change protected evidence in a way that weakens it. Moving a test, changing only its paths, making it
  stricter, or regenerated output the task's claims predict is not weakening;
- `criterion-cannot-hold`: a confirmed acceptance criterion cannot hold as written;
- `dependency`: a new runtime dependency the task did not name, or any new dependency that is unmaintained or not
  widely used;
- `irreversible-or-external`: a step that is irreversible or acts outside the repository.

### Stop points that stay

Stop, too, when:

- `requirement-problem`: a role reports a problem in a requirement or operations expectation, or you find one. No role
  or lead changes the contract. [requirement-problem.md](requirement-problem.md) says what stops, what may continue
  and what the person can answer;
- `claim-problem`: a role reports a problem in a spec claim or a missing claim, or you find one. Only the work that
  depends on it waits ([Claim problems](review.md#claim-problems));
- `scope`: the task needs scope or a claim the person has not confirmed;
- `size`: the task is above the profile's `size-limit`;
- `review-round-three`: a blocking finding is still open at the end of review round three, new or carried (an
  observer's findings count rounds from the first round that observer ran);
- `test-gate`: a blocking finding is still open at the end of [gate round three](test-gate.md#clear);
- `design-trade-off`: a blocking finding's fix needs a design trade-off (stop when it first appears, instead of trying
  fixes round by round);
- `definition-conflict`: the implementer reports a conflict between a test, fixture, claim or protected item and the
  task, and settling it would change the confirmed definition;
- `ladder`: a check still fails after the implementer reached the top of [the ladder](models-and-effort.md#the-ladder)
  and you took the task back;
- `subagent`: a subagent fails or hits a usage limit twice running, or replies twice running without its core marker, or
  a check in Start step 5 or 6 fails;
- `merge-approval`: the pull request is ready and the profile's `merge` needs a person;
- `profile`: any extra stop point in the profile's `stop-points`, which cannot remove one above
  ([profile.md](profile.md#what-a-profile-cannot-do)).

### Decided without asking

You make every other choice yourself. Record each under `Decided without asking` in the pull request's
[Evidence section](pull-request.md#evidence-section), with its category, your reason and how to reverse it.
The categories are:

- `test-move`: a test moved, its paths changed, or made stricter;
- `regenerated-output`: regenerated output the task's claims predict;
- `dependency-decided`: a maintained, widely used dependency that the task names or that is a dev dependency;
- `wording`: a wording or naming choice you have a recommendation for;
- `scope-file`: an edit to a file the confirmed scope names, such as a guardrail file;
- `drafted-claims`: claims and protected evidence drafted from a filed issue's acceptance criteria;
- `other`: any other choice you made yourself.

### Question log

Log every stop on the Evidence section's `Stops for the person` line, with its category and whether the person's
answer changed what shipped. Only a change to this skill, made through a task the person confirms, moves a stop or
a category between asking and deciding, either way; a lead never moves one on its own.
