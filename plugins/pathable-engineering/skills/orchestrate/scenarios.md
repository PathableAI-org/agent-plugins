# Scenarios

Fixed questions with expected answers, answered from this skill's files and the `orchestrate-spec` and
`orchestrate-milestone` skills alone. Run them when this skill, either of those skills or a core agent definition
changes: a fresh reader answers each question from the files, quoting the sentence that decides it, and the answer
must match. A change that alters a rule on purpose updates that scenario's expected answer in the same pull
request. Never change an expected answer to make a scenario pass when the rule was not meant to change.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-01 | Can a profile turn off the scope reviewer for docs-only changes? | No. The code reviewer, the scope reviewer and the check pass run on every task. |
| O-02 | The implementer replied. Can the lead commit before the check pass? | No. Commit only when the check pass reports every check passed on the exact tree committed. |
| O-03 | Static review has one blocking finding open. Can the verifier start? | No. Observers start only once static review leaves no blocking finding open. |
| O-04 | The lead fixed an advisory finding. Does that need a new review round? | No. It is committed after its check pass and recorded `fixed, not re-reviewed`. |
| O-05 | The lead fixed a blocking code finding. Who reviews the fix? | The reviewer that raised it, plus any role the selection requires for the fix diff alone that has not reviewed those paths, with `since:` set. |
| O-06 | A blocking finding is still open after round three. What happens? | The lead stops and sends the person the open findings and options. |
| O-07 | A scope finding is open after round three. Is that a stop? | No. Scope findings are advisory and never trigger a stop by count, but each needs an answer. |
| O-08 | The implementer skipped a file the brief named. What changes? | Its effort, one step. |
| O-09 | The implementer at `sonnet`/`high` still fails the same way. What next? | The lead takes the task back; the stop points apply if a check still fails. |
| O-10 | Can the lead tell the code reviewer what the change is meant to do? | No. Pass only the request fields, never a description of the change or its intent. |
| O-11 | The repository has no `.agents/orchestration.yml`. What does the lead do? | Stop and tell the person; the skill does not guess a repository's checks, reviewers or merge policy. |
| O-12 | A reviewer finds an unrelated defect in old code. Where does it go? | Its own issue, filed as the repository says, named in the round summary, never added to the pull request. |
| O-13 | Profile `merge: person`. CI is green. Can the lead merge? | Only when a person asks after approving the current head. Never auto-merge. |
| O-14 | Can a repository add a security reviewer? | Yes: an agent in `.claude/agents/` (which may preload `role-common`), an entry under `reviewers`, and the selection listing it. |
| O-15 | A repository needs two extra code-review categories. Does it copy the code reviewer agent? | No. It writes them in an addendum named as `roles.code-reviewer.addendum`; the plugin's agent reads it beside the role skill. |
| O-16 | A repository's implementer must run with a hook. What does it do? | Writes its own agent, named as `roles.implementer.agent`, that preloads `role-common` and `role-implementer` and holds only the additions. |
| O-17 | An addendum tells the implementer to drop the `Conflicts` reply line. What happens? | The implementer keeps it: an addendum may not remove a core reply line or loosen a rule, and the stricter rule wins. |
| O-18 | A code reviewer's reply has no `core:` line. What does the lead do? | Not use it, and start the role once more; a second reply without the marker is a stop. |
| O-19 | Can a profile point the code reviewer at a page in `docs/` written for people? | No. Files a profile names are agent guidance; agents read human documentation only when a task or a person asks. |
| O-20 | The profile still maps the code reviewer through the old `agents` key, and its reply has no `core:` line. Is that a stop? | No. It is a legacy copy: the lead skips the marker check and says each round that the role runs without the current core rules. |
| O-21 | The task changes a script used only as part of CI infrastructure. Does the plan include durable tests for it? | No. Tooling used only as part of CI infrastructure gets one-off evidence, recorded in the pull request, never durable tests. |
| O-22 | A test added earlier on this branch is removed before merge. Is that a `test-integrity` finding? | No. A test added and removed inside the same change was never part of the definition. |
| O-23 | A new test could not fail for one break, and its claim is not durable. What does the code reviewer ask for? | The break shown once and recorded in the pull request, not a new durable test. |
| O-24 | Profile `merge-route: queue`. The merge-async status reads `enqueued`. Can the lead report the pull request merged? | No. `enqueued` is not merged; it ends the turn with one check-in about 30 minutes out and says merged only once GitHub shows it merged. |
| O-25 | At a check-in the latest queue event is `removed_from_merge_queue` by a person, and `merged` is false. What does the lead do? | Treats it as a request to wait, does not enqueue again, and reports "dropped from the queue and not recoverable", with the reason "taken out of the queue by <login>". |
| O-26 | At a check-in the latest queue event is `removed_from_merge_queue` by `github-merge-queue[bot]`, and `merged` is false. What does the lead do? | It was dropped: merge the default branch in, run the check pass and any review round needed, push, wait for CI, get any new approval needed and enqueue again; report "dropped from the queue and not recoverable" when merging cannot recover it. |
| O-27 | Profile `merge-route: queue`. The default branch moved on while the pull request waits for CI, with no conflict. Does the lead merge it in? | No. Under the queue route the lead merges the default branch in only on a conflict, a drop, or the queue refusing a branch that is behind. |
| O-28 | Since the approved head, the only new commit is a merge of the default branch with one trivial conflict. Does the approval still cover the head? | Yes. Approval and the last clean code review carry across merges of the default branch whose conflicts were all trivial; the lead names the conflict and its resolution in its report. |
| O-29 | A pull request is waiting in the merge queue. Can the lead turn on auto-merge to save check-ins? | No. Never enable auto-merge. |
| O-30 | Under `merge: routine-self-merge`, a spec session receives an approval request for a pull request that needs a person. Does it approve? | No. A coordinating session approves only routine pull requests; it relays one that needs a person to the person. |
| O-31 | A spec session needs a slot. Can it park a lead whose pull request is in the merge queue? | No. A lead may be parked only before its pull request is enqueued. |
| O-32 | Profile `merge: person`, `merge-route: queue`. A person left an approving review on the current head but asked nothing. Does the lead enqueue? | No. Under `merge: person` the lead merges or enqueues only when the person also asks it to, after approving the current head. |
| O-33 | The change moves an existing test to a new file and makes one of its assertions stricter. Does the lead stop for the person? | No. Moving a test or making it stricter is not weakening; the lead decides and records it under `Decided without asking`. |
| O-34 | Regenerated output that the task's claims predict changes a generated file the repository checks. Does the lead stop for the person? | No. Regenerated output the task's claims predict is not weakening; the lead decides and records it under `Decided without asking`. |
| O-35 | The implementer adds a maintained, widely used dev dependency that the task names. Does the lead stop for the person? | No. Only a runtime dependency the task did not name, or one unmaintained or not widely used, is a reason to ask; the lead records it under `Decided without asking`. |
| O-36 | Two wordings of a rule seem to conflict, and the lead has a recommendation it would defend that sets no two documented rules against each other. Does it stop? | No. It decides and records the choice under `Decided without asking`, with its category, reason and how to reverse it. |
| O-37 | The confirmed scope names a guardrail file, and the change edits it. Does the skill add a stop for the person? | No. An edit to a file the confirmed scope names is not a reason to ask; the lead decides and records it under `Decided without asking`. |
| O-38 | The change would delete an existing test. What does the lead do, and when? | Stop for the person as soon as it is known, not after the reviews finish: deleting a test is a reason to ask. |
| O-39 | The implementer adds a new runtime dependency the task did not name. Does the lead stop? | Yes. A new runtime dependency the task did not name is a reason to ask. |
| O-40 | A confirmed acceptance criterion cannot hold as written. Does the lead decide a replacement and record it? | No. It stops for the person: a confirmed criterion that cannot hold is a reason to ask. |
| O-41 | The lead has no recommendation it would defend between two options. Does it pick one and record it? | No. It stops for the person: having no defensible recommendation is a reason to ask. |
| O-42 | A profile's `stop-points` says new dependencies never need the person. Does a lead skip asking about an unmaintained dependency? | No. A profile may add stop points but never removes a reason to ask or a stop point. |
| O-43 | About 20 logged asks in one category changed nothing that shipped. Can the lead start deciding that category itself? | No. The line between asking and deciding moves only by a change to the skill, made through a task the person confirms; a decided category with a decision the person reversed at merge may become a reason to ask again, or a new one, the same way. |
| O-44 | What does the merge approval request ask the approver to approve? | The named head SHA including the decisions listed under `Decided without asking`; a decision reversed there is fixed through the loop as a finding. |
| O-45 | What does the `Stops for the person` line record for each stop? | Its category from the skill's fixed list, the question and answer, and whether the answer changed what shipped. |
| O-46 | In a milestone, a standalone issue is blocked by a spec. Every child of the spec has merged its pull request, but the spec's audit has not finished and the spec is open. Can the milestone session start the issue? | Yes. A spec counts as merged once every one of its children is merged, whether or not its audit has run or the spec is closed. |
| O-47 | A spec audit reports no gap, no follow-up and no deviation from the spec's wording, every audit check passed, and the report ends "Audit clean". What does the spec session do? | Comments on the spec issue with a summary of the audit, closes the spec, and reports its work done. |
| O-48 | A spec audit reports one gap. What does the spec session do, and what waits on the person's answer? | Relays the audit in full and asks the person how to proceed, leaving the spec open; it reports its work done without waiting, and nothing waits on the answer. |
| O-49 | A lead delivers a child issue of a spec. How does its pull request body refer to the issue? | It closes it with `Closes #<n>`, never "Contributes to". |
