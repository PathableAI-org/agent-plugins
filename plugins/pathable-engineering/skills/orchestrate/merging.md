# Merging

Read this at [Round](SKILL.md#round) step 8. The profile's `merge` says who approves; its `merge-route` says how the
pull request reaches the default branch. The repository's `merge-rules` document and `docs.git-workflow` win for the
exact commands and anything else they state more specifically.

## Ready

A pull request is **ready** when, for its current head:

- every local review round is clean, with no escalation open;
- when the verifier is selected, its latest reply reports every claim `established` on that head;
- every CI check has completed and passed, with none pending, cancelled or skipped because another job failed;
- an [approval](#approval) covers that head;
- no [veto](#vetoes) applies.

## Approval

Every pull request is approved for the head it merges or enqueues, before it does. Ask for approval only once the
pull request is ready apart from approval. The request for approval names the head SHA, lists or links the Evidence
section's `Decided without asking` entries, and asks the approver to approve that head including those decisions. A
decision the approver reverses is a finding: fix it through the loop, then ask again for the new head. Record a
reversal by the person on the `Stops for the person` line as a `merge-approval` stop whose answer changed what shipped,
naming the reversed entry's category, such as `merge-approval: reversed wording entry`.

- **`merge: person`, or a pull request `merge-rules` says needs a person under `merge: routine-self-merge`.** The
  person approves. Ask once, as
  [Asking a person for approval](#asking-a-person-for-approval) says. The person's approval is either:
  - an **approving review on the named head**: a review by a person on the pull request whose commit is the named
    head SHA and whose state is `APPROVED`; or, because GitHub refuses an approving review from the pull request's
    author (as when agents open pull requests under the person's account), a review, review comment or pull request
    comment by that author, when the author is a person (`user.type` is `User`), whose whole body, trimmed, is
    `approve <head SHA>`, with the full SHA or at least its first seven characters, naming the named head; or
  - the person's own answer approving that head, given in your session or relayed word for word by a session that
    coordinates you.

  Passing checks and bot comments are not approval. An answer at another stop point is not a merge approval. Under
  `merge: person`, the lead merges or enqueues only when the person also asks it to, after approving the current head.
  An approving review on the named head, given in answer to a request that stated such a review approves merging or
  enqueueing it, is that ask. An approving review left without any such request leaves the merge to the person.
- **A routine pull request under `merge: routine-self-merge` or `merge: plan-approved`.** In every
  `plan-approval.mode`, a pull request `merge-rules` classes as routine takes this approval and no
  [Plan approval](#plan-approval). The session that coordinates you approves it (see
  [parallel-delivery.md](parallel-delivery.md#approving-a-leads-pull-request)). With no coordinating session, you
  approve your own. The approver confirms each of these and otherwise does not approve:
  1. `merge-rules` classes the pull request as routine, and its recorded tier or class says so;
  2. the lead reports every local review round clean, with no escalation open, and, when the verifier is selected,
     every claim `established` on the named head SHA;
  3. every CI check on the named head SHA has completed and passed;
  4. no veto applies;
  5. the Evidence section has a `Decided without asking` list, or says none, and no entry is a
     [reason to ask](SKILL.md#reasons-to-ask).

  The approver replies `approved <head SHA>`. Record `Approved by <session or person> at <SHA>` in the pull request
  body.
- **Any other pull request under `merge: plan-approved`.** [Plan approval](#plan-approval) says who approves it, by
  which items, in each mode. With no `merge-rules`, that is every pull request.

An approval covers a later head only as [Approval across merges of the default branch](#approval-across-merges-of-the-default-branch)
says. Otherwise ask again.

## Plan approval

Under `merge: plan-approved`, a person approved the plan before work started, and a pull request whose evidence shows
the work stayed inside that plan merges without a person's approval at its head. The profile's `plan-approval` block
sets the mode, the marker label and the repository's extra person-only classes ([profile.md](profile.md#keys)).
Plan approval, its six items and its modes decide only a pull request that `merge-rules` does not class as routine;
a routine one takes routine self-merge, as [Approval](#approval) says.

### The six items

A pull request is **plan-approved** only when all six of these hold for its named head:

1. **Marked plan.** The issue the pull request closes, or the spec issue it is a sub-issue of, carries the
   `plan-approval.marker` label, and that issue's body has a `Plan approval:` line naming the person who approved
   the plan, the date and the session where they approved it.
2. **Not person-only.** No [person-only class](#person-only-classes) covers the pull request.
3. **Routine checks.** Items 2 to 5 of the routine self-merge list in [Approval](#approval) hold for the named head.
4. **Inside scope.** The scope reviewer reports no work outside the issue's scope on the named head, and no
   outside-scope finding from any round is closed as `justified`.
5. **Evidence intact.** `Test changes:` names nothing deleted, skipped or loosened, and `New dependencies:` is none or
   names only dev dependencies.
6. **No stop.** `Stops for the person` names no stop before the merge approval, and every `Decided without asking` entry is `drafted-claims` or
   `wording`.

Read the label and the `Plan approval:` line on GitHub when you check item 1, never from memory of an earlier read.
When an item fails, the pull request needs a person's approval, as under `merge: person`.

### Person-only classes

A pull request in any of these classes is never plan-approved. A repository adds classes through
`plan-approval.person-only` and through the classes its `merge-rules` names as person-only, and removes none of these.
A pull request that `merge-rules` says needs a person is not in a person-only class for that reason alone: it goes
through the six items like any other.

- an irreversible change, such as a data migration that drops data or anything sent outside the repository;
- a change to code that handles protected health or personal data, authentication, tenancy or sessions;
- a change to a guardrail, CI, hook, permission or check-configuration file;
- a new runtime dependency;
- a change to a contract (an API, schema, requirement or published interface) that the issue did not accept;
- a release pull request.

### Modes

`plan-approval.mode` takes one of three values. Default `shadow`.

- **`off`.** Act as `merge: person`. Record no `Plan approval:` line.
- **`shadow`.** Work out whether the pull request is plan-approved by the six items, and record the result on the
  Evidence section's `Plan approval:` line ([pull-request.md](pull-request.md#evidence-section)). Then ask the person
  for approval exactly as under `merge: person`, and merge or enqueue only as `merge: person` allows. When the person
  answers, record on the same line whether they changed anything before approving.
- **`on`.** The approver reads `plan-approval.mode` from the profile on the latest `origin/<default branch>`; when it is
  no longer `on`, act as that mode says. Then the approver confirms the six items for the named head. When they all
  hold, the approver replies `approved <head SHA>`; record `Approved by <session> at <SHA>` and `Plan approval: merged
  by plan approval`, then merge or enqueue. When any item fails, record `Plan approval: would self-merge no` with the
  first failing item, as in shadow mode, and ask the person as under `merge: person`.

The approver is the session that coordinates you ([parallel-delivery.md](parallel-delivery.md#approving-a-leads-pull-request)),
or you with no coordinating session, as for routine self-merge. In shadow mode the lead works out the result itself,
because the person approves either way.

Who may set the marker label is in [Rules every loop keeps](SKILL.md#rules-every-loop-keeps).

### Reverting a plan-approved pull request

When a change reverts, in whole or in part, a pull request whose Evidence section says `Plan approval: merged by plan
approval`:

1. File the revert as a defect as the repository says, naming the reverted pull request, its merged head and the
   issue it closed. When an open issue already records that defect, add those to it instead of filing another.
2. When the profile's `plan-approval.mode` is `on`, the change that reverts it sets the mode to `shadow`, in the same
   pull request. A mode of `shadow` or `off` stays as it is. Only a person sets the mode back to `on`.

## Asking a person for approval

Exactly one session puts each approval question to the person, once:

1. The lead asks, as its prompt routes questions for a person. When the prompt routes them through a coordinating
   session, that session asks the person and the lead does not ask as well. With no coordinating session, the lead
   asks the person directly.
2. The request names the pull request and its head SHA, lists or links the `Decided without asking` entries, and asks
   for an approving review on that head, giving the `approve <head SHA>` form for when GitHub refuses the person's
   approving review, to be submitted as a review or a comment on the pull request. It states that such a review
   approves merging or enqueueing that head, including those decisions.
   The session that asks sends one push notification with it when it can.
   Put the request to the person in a session, never on GitHub: no session writes a review, review comment or pull
   request comment, and no session writes the `approve <head SHA>` form anywhere on GitHub.
3. End the turn and wait. When a pull request event or your one check-in wakes you, read the pull request's reviews
   (`gh api repos/<owner>/<repo>/pulls/<number>/reviews`: `user.login`, `user.type`, `commit_id`, `state`, `body`),
   review comments (`.../pulls/<number>/comments`: `user.login`, `user.type`, `commit_id`, `body`) and comments
   (`.../issues/<number>/comments`: `user.login`, `user.type`, `body`), and the pull request's author
   (`.../pulls/<number>`: `user.login`, `user.type`), yourself. No session needs to relay a review: the lead reads
   it on GitHub.
4. Never re-post an unanswered approval question, remind the person or send a second notification for the same head,
   at a check-in or otherwise. Ask again only for a new head that needs a new approval, and then once.

## Vetoes

No session merges or enqueues past any of these, whatever approval it holds:

- a release pull request, such as one that publishes packages: only a person merges it;
- a person asking for the pull request to wait, including a person taking it out of the merge queue;
- any further veto `merge-rules` names, such as a hold label.

Check for vetoes immediately before you merge or enqueue.

## Routes

### `merge-route: queue`

The default branch requires GitHub's merge queue, and it is the only queue. The lead of each pull request enqueues
it itself as soon as it is ready. No session keeps a queue of its own, orders merges or tells a lead when to merge.

1. Re-read the pull request's head on GitHub and confirm it equals the SHA the approval covers. The enqueue request
   takes no head SHA, so this check is what ties the queue entry to the approved head.
2. Enqueue with the exact command `docs.git-workflow` gives, as the whole command. When it gives none, the command
   is `gh api -X PUT repos/<owner>/<repo>/pulls/<number>/merge-async -f merge_action=merge_queue`. Send no
   `merge_method`, `commit_title` or `commit_message`: GitHub rejects them in a queue request.
3. The request returns 202 with a request `uuid`, 200 when the pull request is already queued or merged, and 409
   while an earlier request is pending. In the same turn, read
   `gh api repos/<owner>/<repo>/pulls/<number>/merge-async/<uuid>` until its state is `enqueued`, `merged` or
   `failed`, at most five times over about a minute. `pending` is not final. When it is still `pending` after that,
   keep the `uuid`, go to step 4, and read the request again at the check-in before the timeline. Report a `failed`
   request with its reason.
4. `enqueued` is not merged. End the turn with one check-in about 30 minutes out (`send_later` in cloud sessions).
5. At each check-in, read the latest merge-queue event on the pull request's timeline, then whether it merged
   (`gh api repos/<owner>/<repo>/pulls/<number> --jq .merged`). Read every timeline page, `page=1`, `2` and on, until a
   page holds fewer than 100 events, and take the last queue event across all of them:

   ```sh
   gh api 'repos/<owner>/<repo>/issues/<number>/timeline?per_page=100&page=<n>' \
     --jq '"events: \(length)", (.[] | select(.event == "added_to_merge_queue" or .event == "removed_from_merge_queue") | "\(.event) \(.actor.login)")'
   ```

   Then:
   - `merged` is true: it merged. Report "merged".
   - The latest queue event is `removed_from_merge_queue` and `merged` is false: it left the queue without merging.
     A successful merge also records that event, so read `merged` once more before acting. When the event's actor is
     `github-merge-queue[bot]`, the queue **dropped** it: handle it as [Keeping up to date](#keeping-up-to-date)
     says. When the actor is a person, that person took it out: treat it as a request to wait, do not enqueue it
     again, and report "dropped from the queue and not recoverable", with the reason "taken out of the queue by
     <login>".
   - The latest queue event is `added_to_merge_queue`: it is still queued. Schedule the next check-in, about 30
     minutes out.
   - No queue event on any page: report "dropped from the queue and not recoverable", with the reason "no
     merge-queue event found", instead of scheduling another check-in.

This chain of check-ins is the one exception to the single two-hour check-in of
[No polling](SKILL.md#rules-every-loop-keeps): at most one check-in is scheduled at a time, and the chain ends when
the pull request merges or is reported dropped.

When GitHub reports that the default branch does not require a merge queue, use the direct route instead, under the
same rules for when a pull request is ready.

### `merge-route: direct`

Merge with the exact command `docs.git-workflow` gives, pinned to the approved head SHA. When it gives none, the
command is `gh api -X PUT repos/<owner>/<repo>/pulls/<number>/merge -f merge_method=<method> -f sha=<head SHA>`, with
the repository's merge method and the 40-character head SHA.

Under either route, say a pull request merged only once GitHub shows it merged.

## Keeping up to date

Under `merge-route: queue`, the queue tests each pull request against the default branch in its merge group, so a
pull request is not kept up to date while it waits for CI, an approval or the queue. Merge the default branch into it
only when:

1. GitHub reports a conflict with the default branch (the pull request's `mergeable` is `false`);
2. the queue dropped it: a conflict with an entry ahead of it, or a failed merge group with no conflict; or
3. the queue refuses to enqueue it because it is behind the default branch.

Under `merge-route: direct`, merge the default branch in when GitHub reports a conflict, or when branch protection
requires the branch to be up to date before it merges.

Then:

- Merge `origin/<default branch>` into the branch locally and run the check pass on the result. Never use GitHub's
  "Update branch" or its API, and never rebase or force-push.
- Run any review round that
  [Approval across merges of the default branch](#approval-across-merges-of-the-default-branch) requires, and push
  only when it is clean. Wait for CI on the new head, then get any new approval that section requires, and merge or
  enqueue again.
- A drop for any other reason, or one that merging the default branch cannot recover, is reported as "dropped from
  the queue and not recoverable", with the reason, to the session that started you, or to the person when none did.

## Approval across merges of the default branch

An approval and the last clean local code review both still cover a later head when:

1. every commit after the approved or reviewed one is a merge of `origin/<default branch>`, with no non-merge commit
   of the branch's own since: `git rev-list --first-parent --no-merges <approved SHA>..<head>` prints nothing, and each
   merge's second parent is a commit of the default branch; and
2. every conflict in those merges was trivial.

A conflict is **trivial** when its resolution is not about either change's intent, for example ordering two
paragraphs added at the same place. A conflict confined to a generated lockfile is trivial when the session resolves
it by taking the default branch's lockfile and regenerating it with the repository's package manager. The session
that merged the default branch judges this, and names each trivial conflict and its resolution in its report to the
session that started it, or to the person, not on the pull request.

Any other conflict resolution needs a review round on the resolution alone, pushed only when it is clean, and a new
approval once CI has passed on the pushed head. A non-merge commit after the approval goes through a review round as usual and needs a new approval. A
verification result covers one SHA only, so work that ran the verifier needs a new verification round after any merge
of the default branch, whatever its conflicts.
