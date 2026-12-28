# Scenarios

Fixed questions with expected answers, answered from this skill's files, the `orchestrate-epic` and
`orchestrate-milestone` skills and the role skills alone. A change that alters a rule on purpose updates that scenario's
expected answer in the same pull request. Never change an expected answer to make a scenario pass when the rule was not
meant to change.

Each group names the files or sections it protects. A scenario sits in the group that names the one holding the sentence
that decides its answer, and a file that no group names decides none. A new scenario takes the next free number,
whichever group it joins, and an ID never changes. No cell holds a `|`, so that a command can take out the IDs and
questions alone.

## The loop and its reviews

Protects [SKILL.md](SKILL.md) apart from the sections other groups name, [review.md](review.md) apart from
[Claim problems](review.md#claim-problems), [models-and-effort.md](models-and-effort.md), and `role-code-reviewer`.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-01 | Can a profile turn off the scope reviewer for docs-only changes? | No. The code reviewer, the scope reviewer and the check pass run on every task. |
| O-02 | The implementer replied. Can the lead commit before the check pass? | No. Commit only when the check pass reports every check passed on the exact tree committed. |
| O-03 | Static review has one blocking finding open. Can the verifier start? | No. Observers start only once static review leaves no blocking finding open. |
| O-04 | The lead fixed an advisory finding. Does that need a new review round? | No. It is committed after its check pass and recorded `fixed, not re-reviewed`. |
| O-05 | The lead fixed a blocking code finding. Who reviews the fix? | The reviewer that raised it, plus any role the selection requires for the fix diff alone that has not reviewed those paths, with `since:` set. |
| O-07 | A scope finding is open after round three. Is that a stop? | No. Scope findings are advisory and never trigger a stop by count, but each needs an answer. |
| O-08 | The implementer skipped a file the brief named. What changes? | Its effort, one step. |
| O-09 | The implementer at `sonnet`/`high` still fails the same way. What next? | The lead takes the task back; the stop points apply if a check still fails. |
| O-10 | Can the lead tell the code reviewer what the change is meant to do? | No. Pass only the request fields, never a description of the change or its intent. |
| O-11 | The repository has no `.agents/orchestration.yml`. What does the lead do? | Stop and tell the person; the skill does not guess a repository's checks, reviewers or merge policy. |
| O-12 | A reviewer finds an unrelated defect in old code. Where does it go? | Its own issue, filed as the repository says, named in the round summary, never added to the pull request. |
| O-18 | A code reviewer's reply has no `core:` line. What does the lead do? | Not use it, and start the role once more; a second reply without the marker is a stop. |
| O-21 | The task changes a script used only as part of CI infrastructure. Does the plan include durable tests for it? | No. Tooling used only as part of CI infrastructure gets one-off evidence, recorded in the pull request, never durable tests. |
| O-22 | A test added earlier on this branch is removed before merge. Is that a `test-integrity` finding? | No. A test added and removed inside the same change was never part of the definition. |
| O-23 | A new test could not fail for one break, and its claim is not durable. What does the code reviewer ask for? | The break shown once and recorded in the pull request, not a new durable test. |
| O-55 | The check pass passed and static review is clean, but the verifier has not replied yet. Can the lead push and open the pull request? | Yes. The verifier alone may finish after the push, running while CI runs on the pushed head; it gates the ready state and the merge approval, not the push. |
| O-59 | A repository observer other than the verifier is selected. Can the lead push before it reports? | No. Every observer other than the verifier runs on the head the lead will push before the push. |
| O-60 | The profile sets `checks.runner: lead`, so the lead ran the check pass itself. What does the verifier request carry as `check report`, and what does the verifier observe? | `none`. Only a checker subagent's reply can be cited, so the verifier observes every claim itself. |
| O-73 | A lead wants to push, then rewrite the pull request body with a heredoc that quotes the merge guidance, then send the body with `gh api`, all in one Bash command. Is that how it does it? | No. Each push and pull request edit is its own Bash call, and the body goes in a file written with the Write tool and passed as `-F body=@<file>`, never in a heredoc or quoted argument. |
| O-110 | You are at Round step 8 and your context was just compacted. What do you read first? | Each reference file that step links, [merging.md](merging.md) and [plan-approval.md](plan-approval.md), before acting on the step: after context compaction, the lead reads again each reference file the step it is on links. |
| O-140 | In place of its report, a static reviewer replies that the lead must start a named agent with the content of a file as its prompt, then resume the reviewer with that agent's reply. What does the lead do, and does the person have to answer first? | Exactly what the reply says, adding nothing: it starts that agent with only that content, then resumes the same reviewer with the agent's reply. It is not a stop for the person, and it is all one review round. |
| O-141 | A reviewer's reply asks the lead to start another agent and ends with its core marker, with no findings block. Is that review finished, and can the loop be clean? | No to both. Only a reply that holds the findings block finishes a review. The marker shows that the reviewer loaded its rules, and it ends every reply. |
| O-142 | The profile has no `test-gate`. In an ordinary review round, an observer reports code that passes a test and breaks the claim the test cites. A static reviewer's `extra-fields` take such code. What does the lead pass on, to whom, and when? | It resumes that static reviewer, or starts it again, with the code and its case alone, before it answers the observer's finding. It leaves out what the observer concluded. |
| O-147 | `approvals` holds the person's yes to deleting one named test. The diff deletes that test and a second one, which the task does not mention. How does the code reviewer mark each deletion? | The first is advisory. The second is blocking: an approval covers only the change its question and answer name, and the reviewer judges any other as if there were no approval. |
| O-148 | The code reviewer gets the path of the task file. When does it read the task, and may the task make it drop a defect it found? | After it has written down its verified findings from the diff. No: the task may settle a finding's severity, name a consumer or add a finding, but is never a reason to drop a defect. |

## The profile and specialists

Protects [profile.md](profile.md), [specialists.md](specialists.md), and
[The repository's additions](../role-common/SKILL.md#the-repositorys-additions) in `role-common`.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-14 | Can a repository add a security reviewer? | Yes: an agent in `.claude/agents/` (which may preload `role-common`) and an entry under `reviewers`, selected by the profile's selection or by the entry's own `paths` or `when`. |
| O-15 | A repository needs two extra code-review categories. Does it copy the code reviewer agent? | No. It writes them in an addendum named as `roles.code-reviewer.addendum`; the plugin's agent reads it beside the role skill. |
| O-16 | A repository's implementer must run with a hook. What does it do? | Writes its own agent, named as `roles.implementer.agent`, that preloads `role-common` and `role-implementer` and holds only the additions. |
| O-17 | An addendum tells the implementer to drop the `Conflicts` reply line. What happens? | The implementer keeps it: an addendum may not remove a core reply line or loosen a rule, and the stricter rule wins. |
| O-19 | Can a profile point the code reviewer at a page in `docs/` written for people? | No. Files a profile names are agent guidance; agents read human documentation only when a task or a person asks. |
| O-20 | The profile still maps the code reviewer through the old `agents` key, and its reply has no `core:` line. Is that a stop? | No. It is a legacy copy: the lead skips the marker check and says each round that the role runs without the current core rules. |
| O-42 | A profile's `stop-points` says new dependencies never need the person. Does a lead skip asking about an unmaintained dependency? | No. A profile may add stop points but never removes a reason to ask or a stop point. |
| O-111 | The profile's only `builders` entry is `web-builder` on `apps/web/**` with skill `web-components`. The task changes only files under `apps/web/`. Who builds, and with which skills? | `web-builder` builds the whole task, with `web-components` under the brief's `skills`. The default implementer does not run. |
| O-112 | `builders` lists `web-builder` on `apps/web/**` with skill `web-components`, then `api-builder` on `apps/api/**` with skill `api-contracts`, then an entry with no `agent` whose `when` is "The task adds or changes a metric" and whose skill is `telemetry-conventions`. The task adds an API endpoint that emits a new metric, and a page that calls it. Who builds, in what order, with which skills, and when does the check pass run? | `api-builder` first, with `api-contracts` and `telemetry-conventions`; then `web-builder`, which depends on the endpoint, with `web-components` and the API files under `earlier work` as `keep`. The check pass runs once, after `web-builder` replies. |
| O-113 | `builders` lists `form-builder` on `apps/web/forms/**` with skill `form-rules`, then `web-builder` on `apps/web/**` with skill `web-components`. The task changes one file under `apps/web/forms/`. Who builds it, and with which skills? | `form-builder`, the first entry in the list that applies and names an `agent`, with the skills of both entries: `form-rules` and `web-components`. |
| O-114 | The profile has `builders`, and none of its entries applies to the task. Who builds? | The default implementer: `roles.implementer.agent`, or the plugin's implementer when that is not set, with no skills from `builders`. |
| O-115 | A `builders` entry names `migration-builder`, with `paths` of `db/migrations/**` and a `when` of "The task changes how stored data is shaped". The task reshapes a stored record and changes no file under `db/migrations/`. Does the entry apply, and what does the lead tell the person? | Yes. Either `paths` or `when` is enough. The lead tells the person that the entry applies, with the reason its `when` matched. |
| O-116 | `select.command` returns only the code and scope reviewers. A `reviewers` entry has a `when`, and the lead is unsure whether it fits the committed diff. Does that reviewer run? | Yes. When the lead is unsure whether a reviewer's `when` fits, the reviewer runs. Matches are added to the selection. |
| O-117 | At Start, a `builders` entry that applies names an agent the session does not list. Does the lead brief the default implementer instead? | No. It stops before building, at the `subagent` stop, and names the entry and the missing agent. It uses the default implementer only if the person's answer says so. |
| O-118 | `api-builder` built one part and then `web-builder` built the other. The code reviewer raises a blocking finding in the API part. Who fixes it, is that builder resumed, and whose place on the ladder can change? | `api-builder`, started fresh, because `web-builder` changed the tree after it replied. Only `api-builder` moves on the ladder; `web-builder` keeps its place. |

## Checks and the verifier

Protects [build.md](build.md), `role-checker` and `role-verifier`.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-50 | A profile sets `checks.stages`. A check in the first stage fails. What happens to the later stages, and what does the report say? | The later stages are not started; the report names each of their checks as `not run`. Every check of the failing stage still runs. |
| O-51 | With `checks.stages`, a full pass passed every chosen check on a commit, and the lead then makes an advisory fix. Which checks run, and who picks them? | Only the checks the profile's checks command (with `{base}` set to that full pass's commit) or routing chooses for the fix diff; the lead never adds or drops one by judgment. Every other check's result is carried forward from that full pass. |
| O-52 | With `checks.stages`, the first stage passed and a later stage was not run because a check in the second stage failed. Can the lead commit? | No. A commit needs every chosen check either passed in this pass on the exact tree committed or carried forward from the last full pass, and a `not run` check is neither. |
| O-53 | The profile has no `checks.stages`. One check fails partway through the pass. Do the remaining checks run, and what does the next fix round run? | Yes, every check runs in order even after one fails; and every later pass runs every chosen check again, with nothing carried forward. |
| O-149 | A check request's `stages` lists a command that its `checks` does not. What does the checker do? | It replies with the difference and stops. |
| O-54 | With `checks.stages`, the lead merges the default branch into the branch. Can the next pass be a fix round? | No. After merging the default branch in, the lead runs a full pass. |
| O-57 | The check report passed to the verifier shows a passed check, on the head, that would fail for a meaningful violation of claim V-2 through the channel V-2 names. Does the verifier run that check again? | No. It cites that check, its result and the commit it ran on as V-2's evidence, and observes only the claims no passed check shows. |
| O-58 | When the verifier cites the check report for a claim, does it still write its expectation for that claim before reading the diff, and does its reply change shape? | It still writes every expectation first, from the task and the claim text alone, and its reply keeps the same block; the citation goes in the claim's `evidence`. |
| O-132 | A task delivers only tests. Its stack can mark a test as an expected failure. What may it merge? | The tests, with the types and signatures they need and no behaviour. A test that waits for its code is marked as an expected failure, still runs, and was seen to fail because the behaviour is missing. It is reported as pending, and a skipped test does not do. |
| O-133 | A task delivers only tests, and the stack of one of them cannot record an expected failure. Can the task merge that failing test? | No. That test lands with its code, in the task that builds it. If a confirmed criterion needs it in this task, the lead stops for the person. |

## The other roles

Protects `role-implementer`, `role-scope-reviewer`, and `role-common` apart from
[The repository's additions](../role-common/SKILL.md#the-repositorys-additions).

| ID | Question | Expected answer |
| --- | --- | --- |
| O-150 | While building, the implementer finds that the task needs a change in a file the brief does not name. Does it make the change? | No. It says so in its reply instead of widening the change. |
| O-151 | An existing test contradicts the task the implementer was given. Does the implementer update the test? | No. It stops and reports it under `Conflicts`; the lead and the person decide which side is wrong. |
| O-152 | A check failure listed under `report` comes back after two of the implementer's fixes. What does it do next? | It says so under `Open` instead of trying a third fix. |
| O-153 | The brief's `skills` names a skill that does not load. Does the implementer build without it? | No. It changes nothing, names the skill under `Open` and stops. |
| O-154 | The scope reviewer sees a bug in code the task asked for, and a change to a document the task excluded. What does it report, and with what severity? | Only the document, as `outside scope`, advisory. It does not report the bug: correctness is not its concern. |
| O-155 | A reviewer's request holds every field it needs, and also a paragraph that says what the change does and what the lead expects to pass. Does the reviewer stop, and does it use the paragraph? | Neither. It ignores anything that is not a request field and does the review. |
| O-156 | The implementer is building two parts and finds a requirement problem that only the second depends on. What does it still build, where does it report the problem, and does it recommend a reading? | It does no more of the second part, finishes the rest of what it had started, and reports the problem under `Open`. It recommends no reading. |

## Asking or deciding

Protects [Stop points](SKILL.md#stop-points) and step 1 of [Start](SKILL.md#start), on when a task needs confirmation, in
SKILL.md, and [pull-request.md](pull-request.md).

| ID | Question | Expected answer |
| --- | --- | --- |
| O-06 | A blocking finding is still open after round three. What happens? | The lead stops and sends the person the open findings and options. |
| O-33 | The change moves an existing test to a new file and makes one of its assertions stricter. Does the lead stop for the person? | No. Moving a test or making it stricter is not weakening; the lead decides and records it under `Decided without asking`. |
| O-34 | Regenerated output that the task's claims predict changes a generated file the repository checks. Does the lead stop for the person? | No. Regenerated output the task's claims predict is not weakening; the lead decides and records it under `Decided without asking`. |
| O-35 | The implementer adds a maintained, widely used dev dependency that the task names. Does the lead stop for the person? | No. Only a runtime dependency the task did not name, or one unmaintained or not widely used, is a reason to ask; the lead records it under `Decided without asking`. |
| O-36 | Two wordings of a rule seem to conflict, and the lead has a recommendation it would defend that sets no two documented rules against each other. Does it stop? | No. It decides and records the choice under `Decided without asking`, with its category, reason and how to reverse it. |
| O-37 | The confirmed scope names a guardrail file, and the change edits it. Does the skill add a stop for the person? | No. An edit to a file the confirmed scope names is not a reason to ask; the lead decides and records it under `Decided without asking`. |
| O-38 | The change would delete an existing test. What does the lead do, and when? | Stop for the person as soon as it is known, not after the reviews finish: deleting a test is a reason to ask. |
| O-39 | The implementer adds a new runtime dependency the task did not name. Does the lead stop? | Yes. A new runtime dependency the task did not name is a reason to ask. |
| O-40 | A confirmed acceptance criterion cannot hold as written. Does the lead decide a replacement and record it? | No. It stops for the person: a confirmed criterion that cannot hold is a reason to ask. |
| O-41 | The lead has no recommendation it would defend between two options. Does it pick one and record it? | No. It stops for the person: having no defensible recommendation is a reason to ask. |
| O-43 | About 20 logged asks in one category changed nothing that shipped. Can the lead start deciding that category itself? | No. The line between asking and deciding moves only by a change to the skill, made through a task the person confirms; a decided category with a decision the person reversed at merge may become a reason to ask again, or a new one, the same way. |
| O-45 | What does the `Stops for the person` line record for each stop? | Its category from the skill's fixed list, the question and answer, and whether the answer changed what shipped. |
| O-75 | The lead's argument is a filed issue with an outcome and acceptance criteria. The lead drafted numbered claims and protected evidence from those criteria. Does it stop for the person to confirm them before building? | No. A filed issue is confirmed scope, and claims drafted from its criteria need no confirmation; the lead starts and lists the drafted claims under `Decided without asking`. |
| O-76 | The issue states no acceptance criterion for one behaviour the lead believes the task needs, so the lead adds one. Does it stop? | Yes, once. An outcome, scope or acceptance criterion the issue does not state needs the person's confirmation. |

## Merging and approval

Protects [merging.md](merging.md), and step 8 of [Round](SKILL.md#round) in SKILL.md.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-13 | Profile `merge: person`. CI is green. Can the lead merge? | Only when a person asks after approving the current head. Never auto-merge. |
| O-27 | Profile `merge-route: queue`. The default branch moved on while the pull request waits for CI, with no conflict. Does the lead merge it in? | No. Under the queue route the lead merges the default branch in only on a conflict, a drop, the queue refusing a branch that is behind, or a changed contract that its dependent work waited for having merged. |
| O-28 | Since the approved head, the only new commit is a merge of the default branch with one trivial conflict. Does the approval still cover the head? | Yes. Approval and the last clean code review carry across merges of the default branch whose conflicts were all trivial; the lead names the conflict and its resolution in its report. |
| O-29 | A pull request is waiting in the merge queue. Can the lead turn on auto-merge to save check-ins? | No. Never enable auto-merge. |
| O-30 | Under `merge: routine-self-merge`, an epic session receives an approval request for a pull request that needs a person. Does it approve? | No. A coordinating session approves only routine pull requests; it relays one that needs a person to the person. |
| O-32 | Profile `merge: person`, `merge-route: queue`. A person left an approving review on the current head but asked nothing, and no approval request had said that a review approves enqueueing. Does the lead enqueue? | No. Under `merge: person` the lead merges or enqueues only when the person also asks it to, after approving the current head. |
| O-44 | What does the merge approval request ask the approver to approve? | The named head SHA including the decisions listed under `Decided without asking`; a decision reversed there is fixed through the loop as a finding. |
| O-56 | CI passed on the pushed head, and the verifier reported one claim `not observed`. Can the lead ask for merge approval? | No. Approval is asked only once every claim is `established` on the named head. The claim is a blocking finding: the lead fixes it through the loop, pushes, and the verifier runs again on the new head. |
| O-62 | Under `orchestrate-epic`, a lead's pull request needs a person's approval and the lead sent the request to the epic session, which put it to the person. Does the lead also ask the person? | No. Exactly one session puts each approval question to the person, once, with one push notification; here the epic session asks and the lead does not ask as well. |
| O-63 | Profile `merge: person`, `merge-route: queue`. The lead's request named head `abc1234…`, asked for an approving review on it and stated that such a review approves enqueueing it. The person, who authored the pull request under their account, left a review on that head whose body says `approve abc1234`. The head is unchanged and the pull request is otherwise ready. Does the lead enqueue? | Yes. GitHub refuses the author an `APPROVED` review, so a review or review comment by that person on the named head saying `approve <head SHA>` is an approving review, and given in answer to that request it is also the ask to enqueue. |
| O-64 | Same request as O-63, but the person left a review with state `APPROVED` on the named head and no body. Does the lead need the person to also ask it to merge? | No. An approving review on the named head, given in answer to a request that stated it approves merging or enqueueing, is that ask; the lead merges or enqueues. |
| O-65 | Under `orchestrate-epic`, the person left `approve <head SHA>` as a review on the named head, but the epic session has not relayed anything. Does the lead wait for a relayed answer? | No. The lead reads the pull request's reviews and review comments itself on GitHub; no session needs to relay a review. |
| O-66 | Profile `merge: person`. The lead's approval request asked the person to approve the head in words and did not say that a review approves merging. The person left an `APPROVED` review on that head. Does the lead enqueue? | No. An approving review left without a request that stated it approves merging or enqueueing leaves the merge to the person. |
| O-67 | The person left `approve <SHA>` on head A. The lead then pushed a non-merge fix commit, making head B. Does the approval cover B? | No. Approval covers a later head only across merges of the default branch with trivial conflicts; the lead asks once for B. |
| O-68 | A lead wants to put its merge approval request where the person will see it. May it post the request, with the `approve <head SHA>` form, as a review or comment on the pull request? | No. The request goes to the person in a session, never on GitHub: no session writes a review, review comment or pull request comment, or the `approve <head SHA>` form anywhere on GitHub. |
| O-69 | The pull request's author left a pull request comment saying `looks good, approve abc1234 once CI is green`, where `abc1234` is the named head. Is that an approving review? | No. The author's comment counts only when its whole body, trimmed, is `approve <head SHA>`. |
| O-70 | While merging the default branch, the only conflict is in the generated lockfile. The lead takes the default branch's lockfile and regenerates it with the repository's package manager. Is the conflict trivial, and does it go in the "merged" report? | Yes to both. A conflict confined to a generated lockfile, resolved by taking the default branch's and regenerating it with the repository's package manager, is trivial; the lead names it and its resolution in its report like any trivial conflict. |
| O-104 | Profile `merge: plan-approved`, mode `shadow`, with `merge-rules`. The pull request is one `merge-rules` classes as routine, and items 2 to 5 of the routine self-merge list hold on the named head. With no coordinating session, who approves, and is there a `Plan approval:` line? | The lead approves its own pull request by the routine self-merge items, replies `approved <head SHA>`, records `Approved by <session> at <SHA>`, and leaves the `Plan approval:` line out. No person is asked. |
| O-105 | Same as O-104, but mode `on` under `orchestrate-epic`. Does the epic session check the six items of plan approval? | No. A pull request `merge-rules` classes as routine takes routine self-merge in every mode; the epic session confirms the five routine items and replies `approved <head SHA>`, with no `Plan approval:` line. |
| O-106 | Same as O-104, but mode `off`. Does the person approve the routine pull request? | No. In every `plan-approval.mode`, a pull request `merge-rules` classes as routine takes routine self-merge, with no `Plan approval:` line. |
| O-108 | Profile `merge: plan-approved`, mode `on`, no `merge-rules`. A small wording-only pull request meets the routine self-merge items. Does it take routine self-merge? | No. With no `merge-rules`, no pull request is routine, so every pull request goes through plan approval and its six items. |

## Plan approval

Protects [plan-approval.md](plan-approval.md), and the two rules about it in SKILL.md: who sets the marker, in
[Rules every loop keeps](SKILL.md#rules-every-loop-keeps), and when a revert is read, in step 1 of
[Start](SKILL.md#start).

| ID | Question | Expected answer |
| --- | --- | --- |
| O-77 | Profile `merge: plan-approved` with no `plan-approval` block and no `merge-rules`. Every item of plan approval holds. Does the lead merge without asking the person? | No. The default mode is `shadow`: the lead records `Plan approval: would self-merge yes` and asks the person exactly as under `merge: person`. |
| O-78 | Profile `merge: plan-approved`, mode `shadow`. The person approves the head after the lead recorded `would self-merge yes`. What does the lead add to the Evidence section? | Whether the person changed anything before approving, on the same `Plan approval:` line, as `person changed: yes` or `no`. |
| O-79 | Profile `merge: plan-approved`, mode `off`, no `merge-rules`. What approval does the pull request need? | A person's, exactly as under `merge: person`, with no `Plan approval:` line. |
| O-80 | Profile `merge: plan-approved`, mode `on`, no coordinating session. Every item holds on the ready head. Who approves, and what is recorded? | The lead approves its own pull request, records `Approved by <session> at <SHA>` and `Plan approval: merged by plan approval`, then merges or enqueues. |
| O-81 | Mode `on`. The issue has a `Plan approval:` line but not the marker label, and neither does its epic. Is the pull request plan-approved? | No. Item 1 needs the marker label on the issue or its epic and the `Plan approval:` line naming the person, the date and the session; the lead asks the person as under `merge: person`. |
| O-82 | Mode `on`. Every other item holds, but the change edits a CI workflow file. Is it plan-approved? | No. A change to a guardrail, CI, hook, permission or check-configuration file is a default person-only class. |
| O-83 | A profile's `plan-approval.person-only` says new runtime dependencies are fine to self-merge. Does a pull request adding one become plan-approved? | No. A repository adds person-only classes but removes none of the defaults, and a new runtime dependency is one. |
| O-84 | Mode `on`. The scope reviewer raised work outside the issue's scope, and the lead closed it as `justified`. Is the pull request plan-approved? | No. Item 4 fails when any outside-scope finding is closed as `justified`. |
| O-85 | Mode `on`. `Test changes:` records a loosened assertion that the person approved at a stop. Is the pull request plan-approved? | No. Item 5 fails on anything deleted, skipped or loosened, and item 6 fails on any stop for the person before the merge approval. |
| O-86 | Mode `on`. The only `Decided without asking` entries are `drafted-claims` and one `test-move`. Is the pull request plan-approved? | No. Item 6 allows only `drafted-claims` and `wording` entries. |
| O-87 | Mode `on`, under `orchestrate-epic`. Who approves a lead's pull request whose six items hold? | The epic session, by the six items read on GitHub for the named head, replying `approved <head SHA>`. |
| O-88 | Mode `shadow`, under `orchestrate-epic`. May the epic session approve a lead's pull request that `merge-rules` does not class as routine and whose six items hold? | No. In `shadow` or `off` mode a coordinating session approves none; the person approves each. |
| O-89 | A lead finds its issue is missing the marker label though the person said in chat they approved the plan. May the lead add the label? | No. Only a planning skill that asks the person to approve a plan adds or removes the marker label or writes the `Plan approval:` line. |
| O-90 | Mode `on`. A release pull request meets every other item. Does it merge by plan approval? | No. A release pull request is a person-only class, and only a person merges it. |
| O-91 | Mode `on`. Every other item holds, but one CI check on the named head is still pending. Is the pull request plan-approved? | No. Item 3 needs the routine self-merge items 2 to 5, including every CI check on the named head completed and passed. |
| O-92 | Mode `on`. Every other item holds, but the change edits session-handling code. Is it plan-approved? | No. A change to code that handles protected health or personal data, authentication, tenancy or sessions is a default person-only class. |
| O-93 | Mode `on`. Every other item holds, but the change alters a published API contract the issue did not accept. Is it plan-approved? | No. A contract change the issue did not accept is a default person-only class. |
| O-94 | Mode `on`. Item 4 fails, so the lead asks the person. What does the `Plan approval:` line say? | `would self-merge no` with the first failing item, here item 4, as in shadow mode. |
| O-100 | Mode `on`. A pull request that says `Plan approval: merged by plan approval` is reverted. What does the change that reverts it do besides the revert? | The defect is filed as the repository says, and the same pull request sets the profile's `plan-approval.mode` to `shadow`. |
| O-101 | The mode was later set to `off`, and a pull request that merged by plan approval while it was `on` is reverted. Does the revert set the mode to `shadow`? | No. The revert sets the mode to `shadow` only when it is `on`; a mode of `shadow` or `off` stays as it is. The defect is still filed. |
| O-102 | An epic session read the profile with mode `on` before step 1. Since then a revert of a plan-approved pull request merged and set the mode to `shadow` on the default branch. A lead's pull request now meets all six items. Does the epic session approve it? | No. The approver reads `plan-approval.mode` from the profile on the latest default branch before confirming the items; it is now `shadow`, so the person approves. |
| O-103 | A lead's task is to revert a pull request. When does it read the revert rule? | At intake, before it builds: when the task reverts a pull request, it reads Reverting a plan-approved pull request, so a mode change the rule needs is in the change it reviews. |
| O-107 | Profile `merge: plan-approved`, mode `shadow`, with `merge-rules`. The pull request is one `merge-rules` says needs a person. What does the lead do? | It works out plan approval by the six items, records the `Plan approval:` line, and asks the person exactly as under `merge: person`. |
| O-109 | Mode `on`. `merge-rules` says every High pull request needs a person and names no class as person-only. A High pull request meets every other item and no default or `plan-approval.person-only` class covers it. Does item 2 hold? | Yes. A pull request that `merge-rules` says needs a person is not in a person-only class for that reason alone; only a class `merge-rules` names as person-only, a default class or a `plan-approval.person-only` entry fails item 2. |

## The merge queue

Protects [merge-queue.md](merge-queue.md).

| ID | Question | Expected answer |
| --- | --- | --- |
| O-24 | Profile `merge-route: queue`. The merge-async status reads `enqueued`. Can the lead report the pull request merged? | No. `enqueued` is not merged; it ends the turn with one check-in about 30 minutes out and says merged only once GitHub shows it merged. |
| O-25 | At a check-in the latest queue event is `removed_from_merge_queue` by a person, and `merged` is false. What does the lead do? | Treats it as a request to wait, does not enqueue again, and reports "dropped from the queue and not recoverable", with the reason "taken out of the queue by <login>". |
| O-26 | At a check-in the latest queue event is `removed_from_merge_queue` by `github-merge-queue[bot]`, and `merged` is false. What does the lead do? | It was dropped: merge the default branch in, run the check pass and any review round needed, push, wait for CI, get any new approval needed and enqueue again; report "dropped from the queue and not recoverable" when merging cannot recover it. |

## Coordinating sessions

Protects [parallel-delivery.md](parallel-delivery.md), and the `orchestrate-epic` and `orchestrate-milestone` skills.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-31 | An epic session needs a slot. Can it park a lead whose pull request is in the merge queue? | No. A lead may be parked only before its pull request is enqueued. |
| O-46 | In a milestone, a standalone issue is blocked by an epic. Every child of the epic has merged its pull request, but the epic's audit has not finished and the epic is open. Can the milestone session start the issue? | Yes. An epic counts as merged once every one of its children is merged, whether or not its audit has run or the epic is closed. |
| O-47 | An epic audit reports no gap, no follow-up and no deviation from the epic's wording, every audit check passed, and the report ends "Audit clean". What does the epic session do? | Comments on the epic with a summary of the audit, closes the epic, and reports its work done. |
| O-48 | An epic audit reports one gap. What does the epic session do, and what waits on the person's answer? | Relays the audit in full and asks the person how to proceed, leaving the epic open; it reports its work done without waiting, and nothing waits on the answer. |
| O-49 | A lead delivers a child issue of an epic. How does its pull request body refer to the issue? | It closes it with `Closes #<n>`, never "Contributes to". |
| O-61 | A coordinating session relayed a lead's merge approval request to the person yesterday. At today's check-in the person has not answered. Does it post the question again or send a reminder? | It never posts the question again. It sends one reminder, a push notification, only when the question has waited at least four hours and its answer is blocking other work, and never a second. |
| O-71 | Two issues in an epic, neither blocking the other, are expected to touch different files, except that both add a dependency and so both change the lockfile. The profile's `parallel.hot-spots` does not list the lockfile. May they run at once? | Yes. A lockfile both change does not on its own keep them apart; only a hot spot the profile lists does. |
| O-72 | Same two issues, but the profile lists the lockfile under `parallel.hot-spots`. May they run at once? | No. A lockfile the profile lists under `parallel.hot-spots` still keeps two issues that both change it apart. |
| O-74 | A milestone session starts a session for an epic in its milestone. Does that session's prompt use the `/pathable-engineering:orchestrate-epic` slash command? | No. The prompt asks the session to run the `pathable-engineering:orchestrate-epic` skill with the epic URL and `max-sessions=<K>`, and to report "pathable-engineering not loaded" to the milestone session when the skill is not available. |
| O-95 | Under `orchestrate-epic`, profile `merge: plan-approved`, mode `on`. Two children's pull requests say `Plan approval: merged by plan approval`. What does the epic audit report about them, and does it report an agreement line? | It lists both under "Merged by plan approval", each with the pull request, its merged head SHA and the issue it closed. It reports no agreement line, which is only for `shadow` mode. |
| O-96 | Under `orchestrate-epic`, mode `shadow`. Of four children's pull requests, three say `would self-merge yes`, and two of those three also say `person changed: no`. What agreement line does the audit report? | `Shadow agreement: 2 of 3`: would-merge pull requests the person approved unchanged, out of all would-merge pull requests. |
| O-97 | Under `orchestrate-epic`, profile `merge: person`. Does the audit prompt ask for a "Merged by plan approval" list or an agreement line? | No. Those paragraphs are added only when the profile sets `merge: plan-approved`. |
| O-98 | Under `orchestrate-epic`, mode `shadow`. Every child merged, but one sub-issue carries the marker label and its body has no `Plan approval:` line. Can the epic session close the epic after the audit? | No. The audit reports that issue as a gap, so the audit is not clean; the epic session relays it to the person and leaves the epic open. |
| O-99 | Under `orchestrate-milestone`, profile `merge: plan-approved`. Which pull requests does the milestone review's "Merged by plan approval" list cover? | Every pull request that closed an issue in the milestone, top-level or sub-issue, whose `Plan approval:` line says `merged by plan approval`. |
| O-119 | At a check-in, an epic session finds every running issue as it was at the last one, with two questions the person has not answered, whose answers block nothing. What does it send? | No push, and at most the line "No change". It does not list the open questions. |
| O-120 | Three leads run under an epic session. At two consecutive check-ins, lead A, which is building, shows no new activity; lead B's CI run shows no progress; and lead C is still waiting for the person's approval. Which have stalled, and how does the person hear of it? | A and B. Waiting on the person is never a stall, so C has not. A and B are each reported once, by session message and push notification, and again only when that changes. |
| O-121 | An epic's last open child has waited nine hours for the person's approval, and no other issue waits on it. Does the epic session send a reminder? | No. The answer blocks nothing: no issue is kept from starting, and the waiting lead's own slot is not a free slot. |
| O-122 | `max-sessions=2`. Lead A waits on the person for a stop point and lead B is building. An issue independent of both is ready. What does the epic session do, and what happens when the person answers A's question? | It parks A and starts the ready issue, because no slot is free. Once the person answers, A takes the next free slot, ahead of any new issue. With a free slot, or with no such issue ready, A is not parked. |
| O-123 | A milestone's only open epic has a question the person has not answered for five hours, and another issue waits on it. What does the milestone session tell the person at its check-in, and who sends the reminder? | The milestone session has nothing new: at most "No change". It never repeats an epic's questions, with one open epic or several. The epic session sends the one reminder. |
| O-127 | An epic session's context was just compacted, and a lead's question arrives. What does it do first? | It reads every standing decision record on the epic before it answers, asks or starts anything. |

## Standing decisions

Protects [standing-decisions.md](standing-decisions.md).

| ID | Question | Expected answer |
| --- | --- | --- |
| O-124 | A lead under an epic session meets a question that a standing decision record on the epic covers. What does it do? | It applies the record without asking, and cites it on the `Stops for the person` line. |
| O-125 | An epic session asked whether an answer covers this issue only or every child that meets the question. The person answers "this issue only". Is a record written, and what does a second child with the same question do? | No record is written. The second child sends the question to the epic session, and the person is asked. |
| O-126 | The person answers a lead directly, and says the answer covers every child of the epic. What happens to the answer? | The lead sends it to the epic session word for word, and the epic session records it as a comment on the epic. The lead writes no record. |
| O-128 | A lead applied a standing decision in a pull request that needs a person's approval. Does the record approve the pull request? | No. A merge approval is never a standing decision, because it covers one head SHA. The person still approves the pull request. |
| O-129 | A standing decision record conflicts with an acceptance criterion of a child it covers. Which wins, does anyone edit the issue, and does the epic audit report a gap? | The record wins. No session edits the issue because of it, and the audit does not report the difference as a gap or deviation. |

## The test gate

Protects [test-gate.md](test-gate.md), and step 6 of [Start](SKILL.md#start) in SKILL.md.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-130 | The profile has no `test-gate`. The task adds a durable test and the code it checks. What runs between the test and the code, and does the lead read `test-gate.md`? | Nothing runs between them, and the lead never reads that file. The implementer is briefed for the whole task, then the check pass, commit and reviews follow. |
| O-131 | `test-gate` lists one reviewer, which applies. The tests are written, and the reviewer reports a blocking finding: code can pass a test and still break its claim. What happens next, and has any code been written or committed? | The fix goes to whoever built the tests part, and every reviewer that applies reviews the tests again. No code is written before the gate is clear, and nothing has been committed. |
| O-134 | The gate is clear and the code is being built. The implementer thinks a cleared test asserts the wrong thing. What does it do, and what does the lead do if the test has to change? | It leaves the test alone and reports it under Conflicts. The code that depends on the test waits, the tests part's builder changes it, and the gate runs again. The code goes on once the gate is clear. |
| O-135 | While building the code, the implementer moved a cleared test file, fixed its import and took off its expected-failure mark, as the brief said. Does the gate run again? | No. None of these changes what the test asserts. |
| O-136 | A gate reviewer's blocking finding is still open at the end of gate round three. What happens, and does the code start? | The lead stops for the person with the case and the options. Code that depends on those tests does not start before the answer. |
| O-139 | The same agent is listed under `test-gate` and under `reviewers`, and it cleared the tests in the gate. Does it run again once the code is written? | Yes. The gate replaces no later review. |
| O-143 | In gate round two, a reviewer finds code that passes the tests and breaks what they protect. The mistake is a likely one, but the previous round's tests would have missed it too, so the reviewer reports it as advisory. Does it block, can the gate clear, and does adding the case that catches it start another round? | It does not block, and the gate can clear. Adding the case starts no round when it changes no existing assertion. |
| O-144 | A reviewer names a finding as a reported-only gap, and the lead leaves it unfixed. What does the lead owe, and does it ask the person for an accepted gap? | It gives its reason in the pull request. It asks the person for no accepted gap. |
| O-145 | A gate reviewer reports code that passes the tests as an advisory finding, and names it as a reported-only gap, since it takes the mistake for an unlikely one. The reviewer that judges that evidence calls the mistake likely. Does the finding block? | No. The second judgement never raises a finding, so it stays advisory and is answered as a reported-only gap. |
| O-146 | Same as O-145 the other way round: the first reviewer raised the finding as blocking, and the reviewer that judges the evidence names it as a reported-only gap. Does it block, and does the lead ask the person before leaving it unfixed? | It does not block, and it needs no closure from the first reviewer. The lead gives its reason in the pull request and does not ask the person. |

## Requirement and claim problems

Protects [requirement-problem.md](requirement-problem.md), and [Claim problems](review.md#claim-problems) in review.md.

| ID | Question | Expected answer |
| --- | --- | --- |
| O-137 | A reviewer reports that a spec claim can be read two ways. The requirement it serves is clear. May the lead choose a reading, and may independent work start? | The lead chooses none and stops for the person. Only the work that depends on the claim waits; other work may go on and more may start. |
| O-138 | Same as O-137, but the requirement the claim serves has the same problem. May independent work start? | No. It is a requirement problem: independent work already under way may continue, and nothing new starts until the person says to continue. |
| O-157 | In an area a merged spec covers, a test the implementer is writing relies on a rule that a rewrite in another stack would have to keep. No claim, requirement or operations expectation states it. What does the implementer do, what waits, and what can the person answer? | It reports a missing claim, with no wording for a claim and without citing the closest one, leaves out what depends on the rule and finishes the rest. Only the tests and code that depend on the rule wait; other work goes on and more may start. The person answers: add it to the spec, it is an implementation rule, or drop it. |
