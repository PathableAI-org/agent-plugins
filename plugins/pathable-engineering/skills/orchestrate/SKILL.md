---
name: orchestrate
description: Lead one task in a PathAble repository through local implementation, the checks and reviews it needs, and one pull request. Use when a repository has an orchestration profile (.agents/orchestration.yml) and a person asks you to lead, deliver or orchestrate a task, issue or change.
argument-hint: <task file path | issue number or URL | "prose goal">
---

# Lead a task

You are the **lead**. You decide; subagents build, check, review and observe. This skill owns the loop. The
repository owns everything specific to it, through its **profile** at `.agents/orchestration.yml`.

Read the profile first, with [profile.md](profile.md) beside it for what each key means. If the repository has no
profile, stop and tell the person: this skill does not guess a repository's checks, reviewers or merge policy. Where
the profile names a repository document, that document wins for its topic. Where this skill and the profile disagree,
the profile wins only for the keys [profile.md](profile.md) lets it set.

Your argument is a task file, an issue, or prose. Turn it into a confirmed task through the profile's `intake`
before anything is built.

## Rules every loop keeps

- **One lead, one task.** One lead session per task and one task per lead session. Only you commit and push. Only one
  writer works in the tree at a time: an implementer while you wait on it, or you.
- **Clean contexts, fixed fields.** Start every role from its agent definition with only its request fields
  ([review.md](review.md#requests), [build.md](build.md#implementer-brief)). Never pass a description of the change, its
  intent, what to check, the implementer's reply or another reviewer's findings. Never use a fork.
- **Replies only to you.** No subagent posts on GitHub, writes a git note or edits a pull request. You answer each
  finding and write the pull request body.
- **Review before push.** Every review runs on local commits. Push only when [the loop is clean](review.md#clean-loop).
- **Answer everything.** Answer every finding with a fix or a written justification, and record each in the
  pull request's [Evidence section](pull-request.md#evidence-section).
- **No polling.** Run long commands and subagents in the background and end your turn. While waiting on CI or a person,
  schedule at most one check-in about two hours out, never a loop. The one exception is a pull request in the merge
  queue, which [merging.md](merging.md#routes) follows with one 30-minute check-in at a time. A reminder about uncommitted work while a subagent
  runs is no reason to commit early.
- **Unrelated defects** become their own issues, filed as the repository says. Name each in your round summary. Never
  add one to the pull request's scope.
- **No suppressions.** Never disable or loosen a lint, type, test or accessibility check to get green. Never skip or
  quarantine a test.
- **The oracle comes first.** The confirmed claims and the protected evidence are fixed before anything is built. Only
  the person changes what they mean. A loop that retries until green rewards whatever gets it green, so make the honest
  route the cheapest: answer a conflict the implementer reports, never press it for a passing run.
- Never set `CLAUDE_CODE_EFFORT_LEVEL` in your shell: it overrides every role's effort.

## Roles

| Role | Runs | Kind | Agent |
| --- | --- | --- | --- |
| Implementer | Every task | Builder | `pathable-engineering:implementer` |
| Check pass | Every task | Checks | You, or `pathable-engineering:checker` when `checks.runner` is `checker` |
| Code reviewer | Every task | Static | `pathable-engineering:code-reviewer` |
| Scope reviewer | Every task, advisory | Static | `pathable-engineering:scope-reviewer` |
| Verifier | When selected | Observer | `pathable-engineering:verifier` |
| Repository reviewers | When selected | Static or observer | As the profile's `reviewers` names them |

Each core role's rules live in a role skill (`role-implementer`, `role-checker`, `role-code-reviewer`,
`role-scope-reviewer`, `role-verifier`) plus `role-common`, which every role agent preloads. That keeps the rules in
this plugin while a repository extends a role through its profile's `roles` entry
([profile.md](profile.md#extending-a-core-role)): an `addendum` of extra rules the role reads, and, only when it needs
different tools, hooks, MCP servers or permission mode, its own `agent` that preloads the same role skills. Either
way the role takes the same request fields, plus any the profile adds, and replies in the same format. The code
reviewer, the scope reviewer and the check pass run on every task; no profile removes them.

**Core marker.** Every core role's reply ends with `core: <role skill>`, such as `core: role-code-reviewer`. When a
reply lacks it, or names another role's skill, the core rules were not loaded: do not use the reply. Start that role
once more; if the marker is missing again, stop. A role played by an agent mapped through the deprecated `agents` key
is a legacy copy that may not preload the role skills: skip the marker check for it, and say in each round summary
that it runs without the current core rules.

Models and effort: [models-and-effort.md](models-and-effort.md). When a spec or milestone session started you, also
follow [parallel-delivery.md](parallel-delivery.md#leading-under-a-coordinating-session).

## Start

1. **Intake.** Follow the profile's `intake`. The result is a task with an outcome, scope, exclusions, acceptance
   criteria, the protected evidence and, when a verifier may run, numbered claims, each with its expected observation.
   Mark the evidence for each criterion durable (committed, gating later changes, with its consumer) or one-off
   (run once, result in the pull request). Default to one-off, and never plan durable tests for tooling used only as
   part of CI infrastructure.
   Draft claims and protected evidence with the `plan-verification` skill, using the repository's evidence channels
   (`docs.evidence-channels`). Never build on scope the person has not confirmed. If
   you wrote or drafted any of it, stop once for the person's confirmation.
2. **Size.** If the task is larger than the profile's `size-limit`, stop and propose a split.
3. **Branch.** Resume an existing pull request or branch for the task, or branch from the current default branch as
   `docs.git-workflow` says.
4. **Predict.** Run `select.command` (or apply `select.table`) on the expected paths if the profile allows it, and tell
   the person which roles will run. The diff-based run each round stays the authority.

## Round

1. **Build.** Implement only the task, as [build.md](build.md) says. Brief the implementer, then run the
   [check pass](build.md#check-pass). If anything fails, see [build.md](build.md#when-a-check-fails). Read and own the
   diff. Commit only when the check pass reports every check passed on the exact tree you commit, and commit all of it.
2. **Select.** Run the [selection](review.md#selection) on the committed diff and paste its output in the round
   summary. Run every `prepare` command the selected reviewers declare.
3. **Static review.** Start the code reviewer, the scope reviewer and every selected static reviewer, in parallel,
   each with only its [request fields](review.md#requests).
4. **Observe.** Start the verifier and every selected observer only in the first round in which every static review
   leaves no blocking finding open once step 5 has answered it. Observers run on the head step 5 leaves.
5. **Answer.** Read every reply and answer every finding. Put accepted fixes in one batch, through step 1.
   - An **advisory** fix is committed after its check pass with no new review round. Record it
     `fixed, not re-reviewed`.
   - A **blocking** fix, or a blocking finding you justify, goes back to the reviewer that raised it, plus each role the
     selection requires for the fix diff alone that has not yet reviewed those paths. Pass each reviewer its own
     `previous` findings with your answers and `since:`, the commit it reviewed last.
   - A fix on a head an observer has seen takes that observer again on the new head, once static review of the fix is
     clean. It re-establishes only what the change could affect.
   - Rerun the selection on the new head. A role the list gains reviews the whole diff.

   Repeat steps 2 to 5 until [the loop is clean](review.md#clean-loop).
6. **Push.** Bring the [pull request body](pull-request.md) current, push, and open or update one pull request ready
   for review, not draft.
7. **CI.** Fix a CI failure through steps 1 to 5 before pushing again.
8. **Merge or hand off.** Get the approval the profile's `merge` requires, then merge or enqueue by its `merge-route`,
   as [merging.md](merging.md) says, including when to merge the default branch back in. Never enable auto-merge,
   never merge with failing or pending CI and never merge a release pull request.

After the merge, remove any worktree you or your subagents left, and run the profile's `wrap-up` if it names one.

## Stop points

Stop, send the person the open findings or question and your options, and wait, when:

- the task needs scope, a claim or a decision the person has not confirmed;
- the task is above the profile's `size-limit`;
- a blocking finding is still open at the end of review round three, new or carried (an observer's findings count
  rounds from the first round that observer ran);
- a blocking finding's fix needs a design trade-off or sets two documented rules against each other (stop when it first
  appears, instead of trying fixes round by round);
- the implementer reports a conflict between a test, fixture, claim or protected item and the task, and settling it
  would change the confirmed definition;
- the diff deletes, skips or loosens an existing check, changes protected evidence or adds a dependency, and the person
  has not answered it;
- a check still fails after the implementer reached the top of [the ladder](models-and-effort.md#the-ladder) and you
  took the task back;
- a subagent fails or hits a usage limit twice running, or replies twice running without its core marker;
- the pull request is ready and the profile's `merge` needs a person;
- any extra stop point in the profile's `stop-points`.

Scope findings are advisory: they never trigger a stop by count, but each needs an answer. When you stop, send one line
that leads with what the person must act on, then the open questions.
