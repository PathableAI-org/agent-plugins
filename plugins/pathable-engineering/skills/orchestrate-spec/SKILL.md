---
name: orchestrate-spec
description: Deliver a spec issue's sub-issues, independent ones in parallel within a session budget, each led in its own cloud session by the orchestrate skill, then audit main against the spec. Use only when a person, or an orchestrate-milestone session for a spec issue in its milestone, runs it on a spec issue in a repository with an orchestration profile.
argument-hint: <spec-issue-url> [model=<lead model>] [effort=<lead effort>] [max-sessions=3]
---

# Orchestrate a spec

Arguments: `$ARGUMENTS`

The first argument is the spec issue URL: an issue whose native sub-issues are its delivery issues (its
**children**). The optional `model=` and `effort=` set the model and effort of every session this skill starts, for
this run only; they default to the Lead row of the orchestrate skill's
[models and effort](../orchestrate/models-and-effort.md#roles). The optional `max-sessions=N` is the session budget,
default 3. When a milestone session started this session, the milestone sets the budget and may change it by message;
never ask it for more.

This session is a coordinating session under the orchestrate skill's
[parallel-delivery.md](../orchestrate/parallel-delivery.md), which owns the budget, when issues run in parallel,
approval of leads' routine pull requests, relaying to the person, trivial conflicts, archiving and waiting. Read it
and the repository's profile (`.agents/orchestration.yml`) before step 1; if the repository has no profile, stop and
tell the person. Each child is led by the `pathable-engineering:orchestrate` skill, which owns the roles that lead
starts and their models.

## 1. Work out the order

1. Read the spec issue and its sub-issues (`gh api --paginate repos/<owner>/<repo>/issues/<n>/sub_issues`).
2. For each child, read its blocked-by dependencies
   (`gh api --paginate repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by`).
3. Order the open children so that each comes after all its blockers. Break every remaining tie by the lowest issue
   number, without asking. A closed child counts as delivered once its pull request is confirmed merged, as in step
   2.5.
4. Group the children that may run at once, as
   [When to parallelise](../orchestrate/parallel-delivery.md#when-to-parallelise) says.
5. For a dependency cycle, or a blocker outside the spec that is not merged, as
   [When a blocked issue may start](../orchestrate/parallel-delivery.md#when-a-blocked-issue-may-start) says, ask the
   person, as
   [Relaying to the person](../orchestrate/parallel-delivery.md#relaying-to-the-person) says, with what you see and a
   recommendation. Otherwise tell the person the order, the grouping with its reasons and the budget, and go on.

## 2. Deliver the children within the budget

Start the next child in the order whenever a slot is free and the child may run beside every child already running:

1. Confirm every blocker is merged, as
   [When a blocked issue may start](../orchestrate/parallel-delivery.md#when-a-blocked-issue-may-start) says.
2. Start a lead session, as [Starting a session](../orchestrate/parallel-delivery.md#starting-a-session) says, with
   the `model` and `effort` arguments, and this prompt, filled in:

   ```text
   Run the pathable-engineering:orchestrate skill on <child issue URL>, a child of spec <spec issue URL>.
   If that skill is not available in this session, stop and report
   "pathable-engineering not loaded" to session <this session's ID> with send_message.
   Its blockers are merged: <each blocker issue and its merged pull request URL, or none>. Link them in the pull
   request body.
   Close <child issue URL> from the pull request body with "Closes #<child number>", never "Contributes to".
   Lead it under a coordinating session, as "Leading under a coordinating session" in the orchestrate skill's
   parallel-delivery.md says, and merge it as its merging.md says.
   Approval, naming the head SHA:
   - When merging.md's Approval leaves the pull request to a person, the person approves, by an approving review on the named head, which you
     read yourself on GitHub, or their own answer, relayed to you word for word by this session. This session puts
     your request to the person once, as merging.md's "Asking a person for approval" says; never ask the person as
     well.
   - Otherwise session <this session's ID> approves: send it the pull request URL, head SHA, tier or class, and that
     every local review round is clean with no escalation open. It replies "approved <head SHA>".
   Use send_message to session <this session's ID> for:
   - anything only a person can decide: a stop point, an escalation from review, a guardrail stop, or a pull request
     waiting for a person's approval. Give the question, the options and your recommendation, then wait.
   - an approval request for a pull request that merging.md's Approval does not leave to a person.
   - "merged", with the pull request URL, a one-line summary and each trivial conflict and its resolution, or none.
   - "dropped from the queue and not recoverable", with the reason.
   ```

3. End the turn and wait, as [Waiting](../orchestrate/parallel-delivery.md#waiting) says.
4. Answer each approval request as
   [Approving a lead's pull request](../orchestrate/parallel-delivery.md#approving-a-leads-pull-request) says, and
   relay each question for a person as
   [Relaying to the person](../orchestrate/parallel-delivery.md#relaying-to-the-person) says. When a lead reports
   "dropped from the queue and not recoverable", tell the person.
5. When a lead reports "merged", confirm on GitHub that the pull request merged
   (`gh api repos/<owner>/<repo>/pulls/<n> --jq .merged` is `true`) and the child issue is closed before counting it
   delivered. If either is not so, ask the lead, and tell the person if that does not settle it. Its slot is then
   free. Pass its trivial conflicts on and archive the lead, as
   [Trivial conflicts](../orchestrate/parallel-delivery.md#trivial-conflicts) and
   [Archiving finished sessions](../orchestrate/parallel-delivery.md#archiving-finished-sessions) say.

## 3. Audit the spec

1. When every child has merged, re-read the spec issue and confirm its sub-issue summary shows every child closed. If
   it does not, tell the person which are open and stop.
2. Start one more session, titled `Spec #<n> audit`, with the `model` and `effort` arguments and this prompt, filled
   in:

   ```text
   Read-only audit of spec <spec issue URL>. Do not change code, commit, push, merge anything, or edit or comment on
   issues.
   On the latest origin/<default branch>, check each item of the spec's scope, verification and completion
   criteria, and say whether the default branch delivers it, with the evidence (files, pull requests, check output).
   Run <each command under parallel.audit-checks in .agents/orchestration.yml, or the repository's full lint and test
   commands its guidance names> and report the results.
   Report gaps, follow-ups and any deviation from the spec's wording to session <this session's ID> with
   send_message, and end the report with "Audit clean" when there are none, or "Audit not clean" otherwise. Then
   wait.
   ```

   When the profile sets `merge: plan-approved`, add these paragraphs to the prompt before "Report gaps", filled in
   with the profile's `plan-approval.marker` (default `merge:agent`). Include the second paragraph only when the
   profile's `plan-approval.mode` (default `shadow`) is `shadow`:

   ```text
   Under "Merged by plan approval", list each pull request that closed the spec or one of its sub-issues and whose
   body's Plan approval: line says "merged by plan approval": the pull request, its merged head SHA and the issue it
   closed, or "none".

   Report one agreement line, "Shadow agreement: <a> of <w>". Of the pull requests that closed the spec or one of its
   sub-issues, <w> counts those whose Plan approval: line says "would self-merge yes", and <a> counts those of them
   whose line also says "person changed: no".

   Read the spec issue and each sub-issue on GitHub. Report as a gap each one that carries the <marker> label and whose
   body has no Plan approval: line.
   ```

3. Read the report. It is **clean** only when it reports no gap, no follow-up and no deviation from the spec's
   wording, every audit check passed, and it ends "Audit clean". Any other report is not clean. Archive the audit
   session.
4. When the audit is clean:
   1. Comment on the spec issue with a summary of the audit: each scope item and criterion with the pull request or
      evidence that delivers it, the audit-check results, the `Merged by plan approval` list and the
      `Shadow agreement` line when the audit reported them, and every trivial conflict the leads reported.
   2. Close the spec issue (`gh api -X PATCH repos/<owner>/<repo>/issues/<n> -f state=closed -f
      state_reason=completed`).
   3. Tell the person the spec is delivered and closed, with the comment's link, and report your work done to the
      session that started you, if any.
5. When the audit is not clean, relay it to the person in full, with every trivial conflict the leads reported, and
   ask how to proceed, with your recommendation for each gap and follow-up. Report your work done to the session that
   started you, if any, without waiting for the answer. Leave the spec issue open, and every gap and follow-up alone,
   until the person says how to proceed.
