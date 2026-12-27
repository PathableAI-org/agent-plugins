---
name: orchestrate-epic
description: Deliver an epic's sub-issues, independent ones in parallel within a session budget, each led in its own cloud session by the orchestrate skill, then audit main against the epic. Use only when a person, or an orchestrate-milestone session for an epic in its milestone, runs it on an epic in a repository with an orchestration profile.
argument-hint: <epic-url> [model=<lead model>] [effort=<lead effort>] [max-sessions=3]
---

# Orchestrate an epic

Arguments: `$ARGUMENTS`

The first argument is the epic URL: an issue whose native sub-issues are its delivery issues (its
**children**). The optional `model=` and `effort=` set the model and effort of every session this skill starts, for
this run only; they default to the Lead row of the orchestrate skill's
[models and effort](../orchestrate/models-and-effort.md#roles). The optional `max-sessions=N` is the session budget,
default 3. When a milestone session started this session, the milestone sets the budget and may change it by message;
never ask it for more.

This session is a coordinating session under the orchestrate skill's
[parallel-delivery.md](../orchestrate/parallel-delivery.md), which owns the budget, when issues run in parallel,
relaying and reporting to the person, reminders, trivial conflicts, archiving and waiting. It approves its leads' pull
requests as [merging.md](../orchestrate/merging.md#approving-a-leads-pull-request) says, and records the person's
answers as [standing-decisions.md](../orchestrate/standing-decisions.md) says. Read parallel-delivery.md,
standing-decisions.md and the repository's profile (`.agents/orchestration.yml`) before step 1; if the repository has no
profile, stop and tell the person. Each child is led by the `pathable-engineering:orchestrate` skill, which owns the
roles that lead starts and their models.

The epic's standing decisions are comments on the epic. This command reads them, with `<account>` the login this
session posts as (`gh api user --jq .login`):

```bash
gh api --paginate "repos/<owner>/<repo>/issues/<n>/comments?per_page=100" --jq '.[]
  | select(.user.login == "<account>" and (.body | test("^Standing decision\\r?(\n|$)"))) | {html_url, body}'
```

After context compaction, and when you start on an epic already under way, read parallel-delivery.md, merging.md,
standing-decisions.md and every record before you answer, ask or start anything.

## 1. Work out the order

1. Read the epic and its sub-issues (`gh api --paginate repos/<owner>/<repo>/issues/<n>/sub_issues`).
2. For each child, read its blocked-by dependencies
   (`gh api --paginate repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by`).
3. Order the open children so that each comes after all its blockers. Break every remaining tie by the lowest issue
   number, without asking. A closed child counts as delivered once its pull request is confirmed merged, as in step
   2.5.
4. Group the children that may run at once, as
   [When to parallelise](../orchestrate/parallel-delivery.md#when-to-parallelise) says.
5. For a dependency cycle, or a blocker outside the epic that is not merged, as
   [When a blocked issue may start](../orchestrate/parallel-delivery.md#when-a-blocked-issue-may-start) says, ask the
   person, as
   [Relaying to the person](../orchestrate/parallel-delivery.md#relaying-to-the-person) says, with what you see and a
   recommendation. Otherwise tell the person the order, the grouping with its reasons and the budget, and go on.

## 2. Deliver the children within the budget

Start the next child in the order whenever a slot is free and the child may run beside every child already running,
unless a [requirement problem](../orchestrate/requirement-problem.md#coordinated-runs) is open:

1. Confirm every blocker is merged, as
   [When a blocked issue may start](../orchestrate/parallel-delivery.md#when-a-blocked-issue-may-start) says.
2. Start a lead session, as [Starting a session](../orchestrate/parallel-delivery.md#starting-a-session) says, with
   the `model` and `effort` arguments, and the
   [lead prompt](../orchestrate/parallel-delivery.md#lead-prompt), filled in with these slot values:

   - `<place>`: `a child of epic <epic URL>`
   - `<blocker links>`: ` Link them in the pull request body.`
   - `<approver>`: `session`
   - `<person approval>`:

     ```text
     the person approves, by an approving review on the named head, which you read yourself on GitHub, or their own
       answer, relayed to you word for word by this session. This session puts your request to the person once, as
       merging.md's "Asking a person for approval" says; never ask the person as well.
     ```

   - `<questions and reports>`:

     ```text
     Use send_message to session <this session's ID> for:
     - anything only a person can decide: a stop point, an escalation from review, a guardrail stop, or a pull request
       waiting for a person's approval. Give the question, the options and your recommendation, then wait.
     - an approval request for a pull request that merging.md's Approval does not leave to a person.
     - "merged", with the pull request URL, a one-line summary and each trivial conflict and its resolution, or none.
     - "dropped from the queue and not recoverable", with the reason.
     - an answer from the person that you see while you are parked, or that the person gives you directly, word for
       word.
     The epic's standing decisions are the comments by <account> on <epic URL> whose first line is "Standing
     decision". Read them when you start and again before you send a question or an approval request, and use them as
     the orchestrate skill's standing-decisions.md says.
     ```

3. End the turn and wait, as [Waiting](../orchestrate/parallel-delivery.md#waiting) says.
4. Answer each approval request as
   [Approving a lead's pull request](../orchestrate/merging.md#approving-a-leads-pull-request) says, and
   relay each question for a person as
   [Relaying to the person](../orchestrate/parallel-delivery.md#relaying-to-the-person) says. Read the
   records before you relay a question, and write one after the person answers, only as
   [standing-decisions.md](../orchestrate/standing-decisions.md) says. When a lead reports
   "dropped from the queue and not recoverable", tell the person.
5. When a lead reports "merged", confirm on GitHub that the pull request merged
   (`gh api repos/<owner>/<repo>/pulls/<n> --jq .merged` is `true`) and the child issue is closed before counting it
   delivered. If either is not so, ask the lead, and tell the person if that does not settle it. Its slot is then
   free. Pass its trivial conflicts on and archive the lead, as
   [Trivial conflicts](../orchestrate/parallel-delivery.md#trivial-conflicts) and
   [Archiving finished sessions](../orchestrate/parallel-delivery.md#archiving-finished-sessions) say.

## 3. Audit the epic

1. When every child has merged, re-read the epic and confirm its sub-issue summary shows every child closed. If
   it does not, tell the person which are open and stop.
2. Start one more session, titled `Epic #<n> audit`, with the `model` and `effort` arguments and this prompt, filled
   in:

   ```text
   Read-only audit of epic <epic URL>. Do not change code, commit, push, merge anything, or edit or comment on
   issues.
   On the latest origin/<default branch>, check each item of the epic's scope, verification and completion
   criteria, and say whether the default branch delivers it, with the evidence (files, pull requests, check output).
   Run <each command under parallel.audit-checks in .agents/orchestration.yml, or the repository's full lint and test
   commands its guidance names> and report the results.
   Read the epic's standing decisions: the comments by <account> on the epic whose first line is "Standing decision".
   Where one links a record it replaces, the newest applies. A difference from an issue's or the epic's wording that a
   record covers is not a gap or a deviation: do not report it as one.
   Report gaps, follow-ups and any deviation from the epic's wording to session <this session's ID> with
   send_message, and end the report with "Audit clean" when there are none, or "Audit not clean" otherwise. Then
   wait.
   ```

   Add the [plan-approval audit paragraphs](../orchestrate/parallel-delivery.md#plan-approval-audit-paragraphs) as
   that section says, with `<closed issue>` as `the epic or one of its sub-issues` and `<issues to read>` as
   `the epic and each sub-issue`.

3. Read the report. It is **clean** only when it reports no gap, no follow-up and no deviation from the epic's
   wording, every audit check passed, and it ends "Audit clean". Any other report is not clean. Archive the audit
   session.
4. When the audit is clean:
   1. Comment on the epic with a summary of the audit: each scope item and criterion with the pull request or
      evidence that delivers it, the audit-check results, the `Merged by plan approval` list and the
      `Shadow agreement` line when the audit reported them, every trivial conflict the leads reported, and every
      record that says its rule belongs in an owning document. Never edit that document yourself.
   2. Close the epic (`gh api -X PATCH repos/<owner>/<repo>/issues/<n> -f state=closed -f
      state_reason=completed`).
   3. Tell the person the epic is delivered and closed, with the comment's link, and report your work done to the
      session that started you, if any.
5. When the audit is not clean, relay it to the person in full, with the trivial conflicts and records step 4.1 lists,
   and ask how to proceed, with your recommendation for each gap and follow-up. Report your work done to the session that
   started you, if any, without waiting for the answer. Leave the epic open, and every gap and follow-up alone,
   until the person says how to proceed.
