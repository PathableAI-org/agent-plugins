# Review

Read this at [Round](SKILL.md#round) steps 2 to 5.

## Selection

The code reviewer and the scope reviewer always run. Everything else runs when the profile's selection lists it,
as below. A `reviewers` entry with `paths` or `when` also runs when [it matches](specialists.md#match); name each match in
the round summary.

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

A role's own files define its fields. Before you write the first requests, read these sections and no more of the files:

- [Reviewer request](../role-common/SKILL.md#reviewer-request) in `role-common`, the fields of every reviewer, static or
  observer.
- [Request](../role-code-reviewer/SKILL.md#request) in `role-code-reviewer`, the field the code reviewer adds.
- [Request](../role-verifier/SKILL.md#request) in `role-verifier`, the fields the verifier adds, when it is selected.

A repository reviewer also receives each field in its `extra-fields`, and a core role the profile extends with
`request-extras` receives those fields. Pass these fields and nothing else, and fill them like this:

- Take full SHAs from `git rev-parse`. Reviewers read the local commits; only the verifier may still be running once the
  head is pushed.
- `previous` holds only that reviewer's own findings, with your answers.
- `approvals` comes from the person's own answers, such as those at the `weakens-check` and `dependency`
  [stops](SKILL.md#reasons-to-ask), given in your session or relayed to you, and from the
  [standing decisions](standing-decisions.md) that cover the task. Copy each question and answer, and add nothing of
  your own. An answer that comes after a round goes in the next request.
- `check report` is `none` when you ran the check pass yourself, or when the report does not cover the head. The
  verifier then observes every claim itself.

### Evidence for another reviewer

When a reviewer's `extra-fields` take evidence another reviewer or observer produced, such as code that passed the tests
and still broke a claim, resume it once its own review is [finished](#stop-replies), or start it again, with that evidence
before you answer the finding it came from. Send the evidence alone, without what the other one concluded: evidence may
pass between them, findings never do. This holds in every round, and in the [test gate](test-gate.md).

### Stated claims

Fill `stated-claims` for a reviewer whose `extra-fields` hold it. It gives the reviewer, in words, the claim that a test
citing no ID is there to protect.

1. List every new or changed test of the product that cites no ID. Leave out tests of tooling outside the product.
2. Write one entry for each claim those tests protect, with four lines: `claim`, the sentence; `source`, where it comes
   from; `tests`, each test meant to protect it, as file and title; and `new`, which is `no` when an earlier request for
   this task, one in the test gate included, gave the claim in the same words, and otherwise `yes`.
3. Quote the sentence from the task, or from the rule you gave in the brief. For a new or changed test
   that the brief does not name, quote the rule the builder's reply reports. For one you wrote yourself that the task
   does not cover, state the rule you wrote it for. Never take the sentence from the test, and add nothing about the
   test, the change or what you expect.
4. Write the entries down before you read any review of those tests, and pass the same words to every reviewer that
   takes the field, in every round. A test that a later round adds gets its entry the same way.

With no such test, the field is `none`. When a reviewer lists a product test that no claim was given for, write its
entry and pass it to every reviewer that takes the field. The loop is not [clean](#clean-loop), and a [test
gate](test-gate.md#clear) not clear, until each has judged it.

A gap in a stated claim's protection, other than one a reviewer names as a reported-only gap, is fixed or the person
agrees to leave it (`weakens-check`). It is no accepted gap and has no record in the repository: put the answer on the
Evidence section's `Stops for the person` line, and pass it in `previous`.

A reviewer may report an **unclear stated claim**, one that careful readers would test in two ways. It is no [claim
problem](#claim-problems). Settle it from its source, and when the source does not settle it, ask the person
(`no-recommendation`). Then give the claim in the words that settle it, quoted from the source or the answer, with
`new: yes`, to every reviewer that takes the field. The loop is not [clean](#clean-loop), and a [test
gate](test-gate.md#clear) not clear, until each has judged it.

## Stop replies

A reviewer may answer with a **stop reply**: in place of its report, it asks for something its review needs, such as
another agent's answer. This is not a [stop point](SKILL.md#stop-points), and nothing waits for the person.

- Do exactly what the reply says, adding nothing and leaving nothing out, then resume that reviewer. An agent the reply
  has you start takes only what the reply gives it. It is part of the review, not a role in the loop.
- The stop replies, what they ask for and the report that follows are one round. They belong to a review already under
  way, so a requirement problem does not hold them back.
- A review is **finished** only when a reply holds its findings block. The core marker does not finish one: it shows that
  the reviewer loaded its rules, so it ends every reply, a stop reply included.
- A reviewer that replies that it could not do its review has failed. Start it once more; a second failure is the
  `subagent` [stop point](SKILL.md#stop-points-that-stay).

## Answering findings

After [Round](SKILL.md#round) step 5 batches the accepted fixes through step 1:

- An **advisory** fix is committed after its check pass with no new review round. Record it `fixed, not re-reviewed`.
- A **blocking** fix, or a blocking finding you justify, goes back to the reviewer that raised it, plus each role the
  selection requires for the fix diff alone that has not yet reviewed those paths. Pass each reviewer its own
  `previous` findings with your answers and `since:`, the commit it reviewed last.
- A fix on a head an observer has seen takes that observer again on the new head, once static review of the fix is
  clean. It re-establishes only what the change could affect.
- Rerun the selection on the new head. A role the list gains reviews the whole diff.

## Claim problems

There are two kinds of **claim problem**:

- **A flawed claim:** an [accepted claim](../plan-verification/SKILL.md#accepted-claims), or, where the claims are the
  acceptance criteria of requirements, a criterion that the task adds or rewords in a requirement, that careful readers
  would test in different ways, that contradicts itself or another claim, or that no check could fail for.
- **A missing claim:** a rule that the task's tests or code rely on and that a rewrite in another stack would have to
  keep, but that no claim states. [Missing claims](../role-common/SKILL.md#missing-claims) in `role-common` says when a
  rule is one, and gives the form of the report. Write one you find yourself in that form.

Only the person settles one. No role or lead writes, rewords or picks a claim, or picks a reading.

- When the requirement the claim serves has the same problem, or the claim is an acceptance criterion with a
  [requirement problem](../role-common/SKILL.md#requirement-problems), stop at
  [requirement-problem.md](requirement-problem.md) instead, where nothing new starts.
- Otherwise stop at `claim-problem`: pass the report on as written, with what waits, and send reports you hold at the
  same time together. For a flawed claim, give its readings and recommend none. For a missing claim, give the [three
  answers](#answers-to-a-missing-claim). Only the tests and code that depend on the claim or the rule wait. Other work
  may go on, and more of it may start, other issues included. The task's pull request is not [ready](merging.md#ready)
  while any of its work waits.
- When the answer changes a claim's text or adds a claim, the workflow that writes the spec, or the requirement when the
  claims are its criteria, makes the change, and the dependent work waits for it to merge. Then merge the default branch
  in, as [Keeping up to date](merging.md#keeping-up-to-date) says, where the changed or added claim counts as a changed
  contract.
- Once the dependent work is built by the answer, start each reviewer or observer that listed it under `waiting`, or had
  already judged it, again, with the answer in `previous` and `since: none`, even when the diff has not changed.

### Answers to a missing claim

Offer these three, and recommend one, without wording for a claim:

- **Add it to the spec,** or to a requirement where the claims are acceptance criteria. The workflow that writes that
  document adds the claim, and the dependent work waits until that change merges.
- **It is an implementation rule.** The work goes on, and the test cites no ID.
- **Drop it.** The test or the code that relies on the rule is left out. Name what the task then does not deliver, such
  as an acceptance criterion.

Record the answer on the Evidence section's `Stops for the person` line. When a role reports the same rule again in
this task, give it the recorded answer: the stop does not reopen.

A spec gap, a rule that an accepted requirement promises and no claim states, is not a missing claim. Put it to the
person at the same stop, with the two answers its report gives and never with "It is an implementation rule". "What a
test cites" in `formal-specs:spec-tests` says which tests wait. Without a spec, a rule that a requirement promises
outside its criteria, such as in its Description, and no criterion states is a missing claim, and that answer is left
out for it too. Only the tests wait for it, not the code that keeps the promise.

## Findings format

Every reviewer replies in the findings format of the `role-common` skill
([its Findings section](../role-common/SKILL.md#findings)), then its [core marker](SKILL.md#roles).

Scope findings are always advisory: they never trigger a stop by count, but each needs an answer. A verifier reports
each claim as `established`, `failed` or `not observed`, with its evidence; a failed or unobserved claim is a blocking
finding.

## Clean loop

The loop is clean, and you may push, when:

- every review other than the verifier's is [finished](#stop-replies), and no finding is open as blocking;
- every scope finding is answered and every advisory finding is fixed or justified;
- every observer other than the verifier ran on the head you will push, or on a head whose later changes it could not
  affect;
- every chosen check passed on the head you will push, or was carried forward to it as
  [build.md](build.md#scoped-fix-rounds) allows;
- every reviewer and observer other than the verifier that a requirement problem
  [restarts](requirement-problem.md#answers), or that a [claim problem](#claim-problems) does, has replied,
  when the dependent work went on;
- every change in the diff that is a [reason to ask](SKILL.md#reasons-to-ask) has the person's answer, and every
  other deleted, moved or changed check, change to protected evidence and new dependency is listed under
  `Decided without asking`, both recorded in the Evidence section.

The verifier does not gate the push. When the verifier is selected, it gates the [ready state](merging.md#ready) and
the merge approval instead: its latest reply must report every claim `established` on the pull request's head.

A blocking finding, fixed or justified, is closed only when the reviewer that raised it reports it closed.
