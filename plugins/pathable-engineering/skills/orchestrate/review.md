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

A claim in an accepted spec has a **claim problem** when careful readers would test it in different ways, when it
contradicts itself or another claim, or when no check could fail for it. Only the person settles one. No role or lead
edits the claim or picks a reading.

- When the requirement or operations expectation the claim serves has the same problem, stop at
  [requirement-problem.md](requirement-problem.md) instead, where nothing new starts.
- Otherwise stop at `claim-problem`: pass the report on as written, with its readings and what waits, and recommend
  no reading. Only the tests and code that depend on the claim wait. Other work may go on, and more of it may start,
  other issues included. The task's pull request is not [ready](merging.md#ready) while any of its work waits.
- When the answer changes the claim's text, the workflow that writes the spec changes it, and the dependent work waits
  for that change to merge. Then merge the default branch in, as
  [Keeping up to date](merging.md#keeping-up-to-date) says, where the changed claim counts as a changed contract.
- Once the dependent work is built by the answer, start each reviewer or observer that listed it under `waiting`, or had
  already judged it, again, with the answer in `previous` and `since: none`, even when the diff has not changed.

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
