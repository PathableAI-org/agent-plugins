---
name: orchestrate-milestone
description: Deliver a GitHub milestone's top-level issues, independent ones in parallel within a session budget, each in its own cloud session (orchestrate-epic for an epic, the orchestrate skill for a standalone issue), then review main against the milestone. Use only when a person runs it on a milestone in a repository with an orchestration profile.
argument-hint: <milestone-url> [max-sessions=3]
disable-model-invocation: true
---

# Orchestrate a milestone

Arguments: `$ARGUMENTS`

The first argument is the milestone URL, `https://github.com/<owner>/<repo>/milestone/<number>`. The optional
`max-sessions=N` is the session budget for the whole milestone, default 3.

This session is a coordinating session under the orchestrate skill's
[parallel-delivery.md](../orchestrate/parallel-delivery.md), which owns the budget, when issues run in parallel,
approval of leads' routine pull requests, trivial conflicts, archiving and waiting. Read it and the repository's
profile (`.agents/orchestration.yml`) before step 1; if the repository has no profile, stop and tell the person.

It does not relay questions from the issue sessions: each puts its own questions to the person directly. It approves
only the standalone issues' routine pull requests; an epic session approves its own leads'. Each epic is delivered by
the [`orchestrate-epic`](../orchestrate-epic/SKILL.md) skill in its own session, which owns the sessions it starts.

## Sessions this skill starts

Start each as [Starting a session](../orchestrate/parallel-delivery.md#starting-a-session) says, with these models
from [models and effort](../orchestrate/models-and-effort.md#roles):

| Session | Row | Title |
| --- | --- | --- |
| Epic | Epic session | `Epic #<n>: <title>` |
| Standalone issue | Lead | `Issue #<n>: <title>` |
| Milestone review | Milestone review | `Milestone <number> review` |

Put the reporting text below in `append_system_prompt`, not in `prompt`, so that an epic session's prompt holds only
its command line.

## 1. Work out the order

1. Read the milestone (`gh api repos/<owner>/<repo>/milestones/<number>`), including its description, which holds
   the milestone's requirements.
2. List its top-level issues, the issues in the milestone with no parent:

   ```sh
   gh api 'repos/<owner>/<repo>/issues?milestone=<number>&state=all&per_page=100' --paginate \
     --jq '.[] | select(.pull_request == null and .parent_issue_url == null)
           | [.number, .state, .sub_issues_summary.total, .title] | @tsv'
   ```

   In this skill, an issue with sub-issues (`sub_issues_summary.total` above 0) is an **epic**; one with none,
   including an epic that fits one pull request, is a **standalone issue**.

3. For each open top-level issue and each of its open sub-issues
   (`gh api --paginate repos/<owner>/<repo>/issues/<n>/sub_issues`), read its blocked-by dependencies
   (`gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocked_by`). Map every open blocker to its
   top-level issue: itself, or the issue reached by following `parent_issue_url` until there is none. A sub-issue
   often has no milestone of its own, so a blocker is in the milestone when its top-level issue is in the step 2 list.
   Ignore a blocker that maps to the same top-level issue as the issue it blocks: `orchestrate-epic` orders those.
4. Order the open top-level issues so that each comes after every top-level issue its blockers map to. Break every
   remaining tie by the lowest issue number, without asking. A closed top-level issue counts as delivered.
5. Group the top-level issues that may run at once, as
   [When to parallelise](../orchestrate/parallel-delivery.md#when-to-parallelise) says, judging an epic by all its open
   sub-issues.
6. For a dependency cycle, or a blocker whose top-level issue is outside the milestone and is not merged, as
   [When a blocked issue may start](../orchestrate/parallel-delivery.md#when-a-blocked-issue-may-start) says, ask the
   person as in [Asking the person](#asking-the-person), with what you see and a recommendation.
7. When no `max-sessions` was given and the grouping shows much more or less parallel work than the default budget
   fits, you may propose a different budget to the person, as in [Asking the person](#asking-the-person), before
   starting.
8. Otherwise tell the person the order, the grouping with its reasons and the budget, and go on.

## 2. Deliver the issues within the budget

A standalone issue session takes one slot, and an epic session takes the `K` slots you give it. Keep the total within
the budget. Change an epic's share by sending it `max-sessions=<new K>` with `send_message`. When an issue finishes or
an epic reports freed slots, give them to a running epic or start the next issue with them. Free slots an epic holds by
lowering its share, never by parking the epic session.

Start the next issue in the order whenever a slot is free and the issue may run beside every issue already running:

1. Confirm every top-level issue its blockers map to is merged, as
   [When a blocked issue may start](../orchestrate/parallel-delivery.md#when-a-blocked-issue-may-start) says: a
   standalone issue's pull request merged, or every child of an epic merged, without waiting for that epic's audit or
   closure. Blockers inside the same epic are `orchestrate-epic`'s to order.
2. Start its session.
   - For an epic, the prompt is exactly, filled in, with no `model=` or `effort=` arguments, so its leads take the
     orchestrate-epic defaults:

     ```text
     Run the pathable-engineering:orchestrate-epic skill with the arguments: <epic URL> max-sessions=<K>
     If that skill is not available in this session, stop and report
     "pathable-engineering not loaded" to session <this session's ID> with send_message.
     ```

   - For a standalone issue, the prompt is, filled in:

     ```text
     Run the pathable-engineering:orchestrate skill on <issue URL>, a top-level issue in milestone <milestone URL>.
     If that skill is not available in this session, stop and report
     "pathable-engineering not loaded" to session <this session's ID> with send_message.
     Its blockers are merged: <each blocker issue and its merged pull request URLs, or none>.
     Close <issue URL> from the pull request body with "Closes #<issue number>", never "Contributes to".
     Lead it under a coordinating session, as "Leading under a coordinating session" in the orchestrate skill's
     parallel-delivery.md says, and merge it as its merging.md says.
     Approval, naming the head SHA:
     - When merging.md's Approval leaves the pull request to a person, the person approves, by an approving review on the named head or
       their own answer in this session. Ask them directly, once, as merging.md's "Asking a person for approval"
       says.
     - Otherwise milestone session <this session's ID> approves: send it the pull request URL, head SHA, tier or
       class, and that every local review round is clean with no escalation open. It replies "approved <head SHA>".
     Put anything only a person can decide (a stop point, an escalation from review, a guardrail stop, or a pull
     request waiting for a person's approval) to the person directly in this session, with the options and your
     recommendation, and wait for the answer.
     ```

   - The `append_system_prompt` for either is, filled in:

     ```text
     This session was started by milestone session <this session's ID>, which is delivering milestone <milestone URL>
     within a session budget and starts any issue that <issue URL> blocks once its pull requests have merged.
     Put questions for a person to the person directly; do not send them to the milestone session. Use send_message to
     session <this session's ID> only to:
     - report that your work is done: for an epic, once you have closed it after a clean audit, or relayed an audit
       that is not clean to the person; for a standalone issue, once its pull request has merged. Include the pull
       request URLs, a one-line summary and each trivial conflict resolved merging the default branch and its
       resolution, or none.
     - for an epic: report "children merged", with each child's pull request URL, as soon as every child has merged,
       before its audit.
     - report that the issue is closed, once the person says so or you see it closed on GitHub.
     - for a standalone issue: ask for approval of a pull request that merging.md's Approval does not leave to a
       person, and report "dropped from the queue and not
       recoverable", with the reason.
     - for an epic: report the slots it frees when its budget is lowered.
     - report "pathable-engineering not loaded" when the pathable-engineering skill this session is asked to run is
       not available, and stop.
     ```

     For an epic, add, filled in:

     ```text
     Close <issue URL> yourself only after a clean audit, as orchestrate-epic says; after an audit that is not clean,
     leave it open for the person. Milestone session <this session's ID> sets your max-sessions and may change it by
     message; never ask it for more.
     ```

3. End the turn and wait, as [Waiting](../orchestrate/parallel-delivery.md#waiting) says. When an issue session
   reports, or a check-in finds its issue closed or an epic's children all merged, check the issue on GitHub, and
   start any issue whose blockers are now all merged. Pass on any trivial conflicts a report
   names, as [Trivial conflicts](../orchestrate/parallel-delivery.md#trivial-conflicts) says.
4. Answer each standalone issue's approval request as
   [Approving a lead's pull request](../orchestrate/parallel-delivery.md#approving-a-leads-pull-request) says. Never
   approve a pull request that [merging.md](../orchestrate/merging.md#approval) leaves to a person: that session asks the person directly. When a standalone issue session
   reports "dropped from the queue and not recoverable", tell the person.
5. Count a standalone issue delivered only when GitHub shows it closed and its pull request merged
   (`gh api repos/<owner>/<repo>/pulls/<n> --jq .merged` is `true`). Count an epic delivered once its session reports
   its work done and every child is merged; an epic left open after an audit that is not clean is delivered, and
   nothing waits on the person's answer to that audit. A delivered issue's slots are free. An issue closed before its
   work is done is not delivered: tell the person, and keep its slots counted until they say how to proceed. Archive
   each delivered issue's session as
   [Archiving finished sessions](../orchestrate/parallel-delivery.md#archiving-finished-sessions) says. An epic closed
   with every child merged is not closed early: its session closes it after a clean audit and then reports, so wait
   for that report. A standalone issue closes when its pull request merges with `Closes #<n>`; an epic session closes
   its own epic after a clean audit, and the person closes any other epic. Never close an issue yourself, and never
   ask a session to close one beyond what its prompt above says. When a session reports its issue closed but it is
   still open, tell the person and wait.

## Asking the person

This session asks the person only in the cases in steps 1.6 and 1.7. Put it as one clear question: what is being
decided, the options, and your recommendation with its reason. Send a push notification when the session can. Never
decide on the person's behalf, even when the answer looks obvious.

## 3. Review the milestone

1. When every top-level issue is delivered, re-read the milestone and confirm every issue in it, top-level and
   sub-issue, is closed, apart from an epic left open after an audit that is not clean. If any other is open, tell the
   person which and stop.
2. Start the review session with this prompt, filled in:

   ```text
   Read-only review of milestone <milestone URL>. Do not change code, commit, push, merge anything, or edit, close or
   comment on issues or milestones.
   The milestone's description holds its requirements. On the latest origin/<default branch>, check each requirement
   in it (its goals, outcomes and any completion or verification criteria) and say whether the default branch
   delivers it in full, with the evidence (files, pull requests, check output). Confirm that every issue in the
   milestone is closed, apart from <each epic left open after its audit, or none>, and that each closed delivery
   issue has a merged pull request.
   Run <each command under parallel.audit-checks in .agents/orchestration.yml, or the repository's full lint and test
   commands its guidance names> and report the results.
   Report gaps, follow-ups and any deviation from the milestone's wording.
   ```

   When the profile sets `merge: plan-approved`, add these paragraphs to the prompt before "Report gaps", filled in
   with the profile's `plan-approval.marker` (default `merge:agent`). Include the second paragraph only when the
   profile's `plan-approval.mode` (default `shadow`) is `shadow`:

   ```text
   Under "Merged by plan approval", list each pull request that closed an issue in the milestone, top-level or
   sub-issue, and whose body's Plan approval: line says "merged by plan approval": the pull request, its merged head SHA
   and the issue it closed, or "none".

   Report one agreement line, "Shadow agreement: <a> of <w>". Of the pull requests that closed an issue in the
   milestone, top-level or sub-issue, <w> counts those whose Plan approval: line says "would self-merge yes", and <a>
   counts those of them whose line also says "person changed: no".

   Read every issue in the milestone on GitHub, top-level and sub-issue. Report as a gap each one that carries the
   <marker> label and whose body has no Plan approval: line.
   ```

   And this `append_system_prompt`, filled in:

   ```text
   Send your full report to session <this session's ID> with send_message. Then wait.
   ```

3. Relay the review report to the person in full, with every trivial conflict reported in the milestone. Leave the
   milestone open, and every gap and follow-up alone, until the person says how to proceed.
