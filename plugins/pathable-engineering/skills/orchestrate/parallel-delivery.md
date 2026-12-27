# Parallel delivery

Read this when your session coordinates others, or another coordinates yours. Shared by the `orchestrate`,
`orchestrate-epic`, `orchestrate-milestone` and `epic-milestone` skills.

The `orchestrate-epic` and `orchestrate-milestone` skills deliver several issues at once, each led in its own cloud
session by this skill, within a session budget, `max-sessions=N`. Each of those skills owns its arguments, its order of
work and the prompts it sends. This file owns the rules both follow, and the rules a lead follows when one of them
coordinates it.

A **coordinating session** is an epic or milestone session. It coordinates and relays: it never implements, reviews,
merges or closes anything itself, except that an epic session closes its own epic after a clean audit, as
`orchestrate-epic` says.

## Starting a session

Start every session with `create_session`, and pass:

- `model` and `effort`, explicitly, on every session, from [models-and-effort.md](models-and-effort.md#roles). A
  session inherits its caller's model when `model` is omitted, and falls back to the default effort when `effort` is
  omitted, so a lead started without them runs on the coordinator's lighter model.
- `source_url`: the repository URL, `https://github.com/<owner>/<repo>` of the issue. A session started without it
  has no checkout and blocks.
- `title`: `Issue #<n>: <title>`, `Epic #<n>: <title>`, or the audit or review title the starting skill gives.

Tell the person each session's title and ID when it starts.

Every prompt that asks a session to run a `pathable-engineering` skill also tells it: when that skill is not
available in the session, stop and report "pathable-engineering not loaded" to the session that started it. A
coordinating session that receives that report tells the person and starts no more sessions until they answer.

## Session budget

- The budget counts the sessions in the whole orchestration tree that are working towards landing a pull request:
  leads building, reviewing, waiting on CI or a person, or following their pull request in the merge queue. A lead
  whose pull request is enqueued counts until it merges or is dropped. Coordinating sessions do not count.
- A coordinating session may **park** a lead so other work can go first, but only before its pull request is
  enqueued, never while it is in the queue. A parked lead ends its turn and leaves its branch as it is, and stops
  counting even when its pull request is open. Resuming it takes a free slot, like starting a new session.
- Apart from a budget drop, a coordinating session parks a lead that is waiting on the person when no slot is free
  and another issue is ready that [may run beside](#when-to-parallelise) that lead's issue and every running one, and
  only then, never at a [requirement problem](requirement-problem.md#coordinated-runs). Once the person has
  answered, that lead takes the next free slot, ahead of any new issue.
- A milestone frees an epic's slots by lowering the epic's budget, never by parking the epic session. An epic session
  whose budget drops below its working leads parks the not-yet-enqueued leads furthest from merging until it is within
  the new budget, waits for enqueued ones to merge or be dropped when that is not enough, and reports the freed slots
  to the milestone.
- With `max-sessions=1` at the top, one lead works at a time. It gets its approval, merges or enqueues, and updates
  from the default branch by the same rules as every other lead.

## When to parallelise

Two issues may run at once only when:

- neither blocks the other, directly or through other issues; and
- the coordinating session expects them not to touch the same files, a shared component or a hot spot the profile
  lists under `parallel.hot-spots`.

A parked lead's issue counts as running here.

A generated lockfile that both issues change does not on its own keep them apart: a conflict confined to it is
trivial when resolved as [merging.md](merging.md#approval-across-merges-of-the-default-branch) says. It keeps them
apart only when the profile lists it under `parallel.hot-spots`.

Otherwise they run one after the other. When it announces the order, the coordinating session states its grouping
and the reason for each group. Two independent issues are not an ambiguous order to ask the person about; a
dependency cycle or a blocker outside the epic or milestone that is not
[merged](#when-a-blocked-issue-may-start) is.

## When a blocked issue may start

An issue may start once every issue it is blocked by is **merged**:

- a delivery issue is merged when GitHub shows its pull request merged
  (`gh api repos/<owner>/<repo>/pulls/<n> --jq .merged` is `true`);
- an epic is merged when every one of its children is merged, whether or not its audit has run or the epic is closed.

A blocked issue never waits for an epic's audit, its closure, or a person's answer to that audit.

## Approving a lead's pull request

A coordinating session approves its own leads' routine pull requests, as [merging.md](merging.md#approval) says,
when the profile's `merge` is `routine-self-merge`, and when it is `plan-approved` for a pull request `merge-rules`
classes as routine:

1. Read the pull request on GitHub.
2. Confirm the five items in [Approval](merging.md#approval): routine under `merge-rules`, every local review round
   reported clean with no escalation open and, when the verifier is selected, every claim established on the named
   head SHA, every CI check on that head passed, no veto, and no `Decided without asking` entry that is a reason to
   ask.
3. Reply `approved <head SHA>`, or say which item fails.

For any other pull request under `merge: plan-approved`, it reads `plan-approval.mode` from the profile on the latest
`origin/<default branch>` for each request, as [Modes](plan-approval.md#modes) says, never from its earlier read. When the
mode is `on`, it approves its own leads' pull requests by the six items of [Plan approval](plan-approval.md#the-six-items)
instead, read on GitHub for the named head, and replies `approved <head SHA>` or names the first item that fails. In
`shadow` or `off` mode it approves none of those: it replies `mode is <mode>`, the lead records the `Plan approval:` line as
that mode says, and the person approves.

It never approves a pull request that needs a person under `merge: routine-self-merge`, one that plan approval
leaves to a person, or any pull request under `merge: person`. It relays those to
the person, or the lead asks the person directly, as the starting skill says.

## Relaying to the person

When something reaches a coordinating session that only a person can decide (a stop point, an escalation from
review, a guardrail stop, or a pull request waiting for a person's approval):

- Put it to the person as one clear question: which issue and pull request, what is being decided, the options, and
  a recommendation with its reason. Say what the answer blocks, as
  [Questions that block work](#questions-that-block-work) says.
- Never approve, answer or choose on the person's behalf, even when the answer looks obvious. Approving a routine pull
  request is the coordinating session's own decision, not the person's. An epic session first follows
  [Standing decisions](#standing-decisions).
- Pass the person's answer to the lead with `send_message`, word for word.
- Put a pull request waiting for a person's approval to the person as
  [Asking a person for approval](merging.md#asking-a-person-for-approval) says. Ask each question once: never re-post
  one the person has not answered, at a check-in or otherwise. [One reminder](#one-reminder) is a notification, not a
  second posting.

## Standing decisions

A **standing decision** is a person's answer that they say also covers other children of the epic. A merge approval is
never one: it covers one head SHA. The epic session keeps each as a **record**, a comment on the epic:

- **Reach.** When another open child could meet the same question, the epic session asks, as part of the question,
  whether the answer covers this issue only or every child that meets it. No session widens the reach the person
  states; an answer that states none covers this issue only.
- **Writing.** Only the epic session writes records, each a new comment whose first line is `Standing decision`, posted
  before it passes the answer to any lead. It never edits one: a changed answer is a new record that links the one it
  replaces, and the newest applies.
- **Content.** A record holds the question, the person's answer word for word, the children it covers, the issue where
  it came up, a link to the session where the person answered, and any criterion whose wording it replaces. A generic
  description replaces text that must not be on GitHub, such as a client name, and the record says so. When the answer
  states a rule that outlives the epic, the record says the rule belongs in an owning document.
- **Reading.** Sessions use only records posted by the GitHub account the epic session posts as.
- **Leads.** A lead reads the records when it starts and again before it sends a question or an approval request. It
  applies one that covers the question without asking, and cites it as
  [pull-request.md](pull-request.md#evidence-section) says. When a record it applied has since been replaced, it applies
  the newest one before it sends the request. When coverage is unclear, it sends the question. It sends an answer the
  person gives it directly to the epic session, word for word.
- **Epic session.** It reads the records before it puts a question to the person. When one covers the question, it
  answers the lead with a link to it. When coverage is unclear, it asks the person and quotes the record. When the same
  question already waits for an answer, it adds the second child to that question instead of asking twice.
- **Issue wording.** A record wins over the wording of the issues it covers. No session edits an issue because of it.

## Reporting to the person

A coordinating session writes to the person only what is new since it last wrote:

| What is new | How the person hears it |
| --- | --- |
| A decision only the person can make | Session message, and a push notification when the session can send one |
| A session that [failed or stalled](#failed-and-stalled-sessions) | The same |
| The epic or milestone the person started is finished | The same |
| Progress, such as a merge or a started issue, and anything else new | Session message only |
| Nothing | No push, and at most the line "No change", with no list of open questions |

A question the person has not answered yet is not new. An epic that a milestone session started is progress when it
finishes. The only other push is [one reminder](#one-reminder).

### Failed and stalled sessions

A session has failed when its last turn failed. It has stalled when either holds:

- it is waiting on CI or the merge queue, and two consecutive check-ins each found no progress there;
- it is not waiting on the person, CI or the merge queue, and two consecutive check-ins each found no new activity in
  it.

Report each failure or stall once, and again only when it changes. Waiting on the person is never a stall, however
long it lasts, and neither is a parked lead's wait for a slot.

### Questions that block work

An answer **blocks** work when an issue cannot start until it comes, or a free slot stays empty only because it has
not come. A slot the waiting lead still holds is not a free slot; a free slot that only a parked lead waiting for the
answer could take is one.

- Every question put to the person says what its answer blocks: each such issue, or that it blocks nothing else.
  GitHub lists the issues an issue blocks (`gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocking`).
  A question about an epic's child also blocks every issue outside the epic that the epic or any of its children
  blocks, since that issue waits for the whole epic.
- While the question waits, the coordinating session starts any issue that
  [may run beside](#when-to-parallelise) the running ones and that the [budget](#session-budget) allows,
  except at a [requirement problem](requirement-problem.md#coordinated-runs).

### One reminder

A coordinating session sends one push notification to remind the person of a question, an approval included. It sends
it at the first check-in where both hold, after confirming in the session that asked, and on the pull request for an
approval, that the person has not answered:

- the question was put to the person at least four hours ago;
- its answer blocks work at that check-in.

The reminder names what is blocked and for how long, and links to the question. An epic session reminds for its
children's questions and its own, and a milestone session for its standalone issues' and its own. No question gets a
second reminder, and one whose answer blocks nothing gets none.

## Leading under a coordinating session

When a coordinating session started you, lead the issue with this skill as usual, and:

1. Take the pull request to [ready](merging.md#ready), apart from approval.
2. Ask for its [approval](merging.md#approval), naming the head SHA: from the person, routed as your prompt says,
   when [Approval](merging.md#approval) leaves it to a person; otherwise from the coordinating session your prompt names, with the pull request URL, head
   SHA, its tier or class, that every local review round is clean with no escalation open, that every verifier claim
   is established on that head when the verifier is selected, and the `Decided without asking` entries. End your
   turn while you wait.
3. Merge or enqueue it, and follow it until it merges or is dropped, as [merging.md](merging.md#routes) and, under
   `merge-route: queue`, [merge-queue.md](merge-queue.md) say. Merge the default branch in only as
   [Keeping up to date](merging.md#keeping-up-to-date) says.
4. Report "merged" to the session that started you, with the pull request URL, a one-line summary and each trivial
   conflict you resolved with its resolution, or none. Report "dropped from the queue and not recoverable", with the
   reason, to the same session.
5. Say what the answer blocks in each question you put to the person yourself, as
   [Questions that block work](#questions-that-block-work) says.
6. While you are parked, do not act on an answer from the person that you see first, such as an approving review on
   GitHub. Report it to the session that parked you, and wait until that session resumes you.
7. When your issue is an epic's child, follow [Standing decisions](#standing-decisions).

## Lead prompt

A coordinating session starts a lead for one issue with this prompt. The starting skill gives the value of each
named slot; fill in the rest from the issue, its blockers' merged pull requests and this session's ID:

```text
Run the pathable-engineering:orchestrate skill on <issue URL>, <place>.
If that skill is not available in this session, stop and report
"pathable-engineering not loaded" to session <this session's ID> with send_message.
Its blockers are merged: <each blocker issue and its merged pull request URL or URLs, or none>.<blocker links>
Close <issue URL> from the pull request body with "Closes #<issue number>", never "Contributes to".
Lead it under a coordinating session, as "Leading under a coordinating session" in the orchestrate skill's
parallel-delivery.md says, and merge it as its merging.md says.
Approval, naming the head SHA:
- When merging.md's Approval leaves the pull request to a person, <person approval>
- Otherwise <approver> <this session's ID> approves: send it the pull request URL, head SHA, tier or class, and
  that every local review round is clean with no escalation open. It replies "approved <head SHA>".
<questions and reports>
```

The named slots:

| Slot | What the starting skill states |
| --- | --- |
| `<place>` | Where the issue sits: a child of an epic, or a top-level issue in a milestone |
| `<blocker links>` | Any instruction about linking the blockers, or nothing |
| `<person approval>` | How the person approves and their approval reaches the lead, and who puts the request to the person |
| `<approver>` | Which session approves the rest |
| `<questions and reports>` | Where questions for a person go, and what the lead reports to this session |

## Plan-approval audit paragraphs

When the profile sets `merge: plan-approved`, a coordinating session adds these paragraphs to its audit or review
prompt before "Report gaps", filled in with the profile's `plan-approval.marker` (default `merge:agent`) and the
starting skill's `<closed issue>` and `<issues to read>`. Include the second paragraph only when the profile's
`plan-approval.mode` (default `shadow`) is `shadow`:

```text
Under "Merged by plan approval", list each pull request whose body's Plan approval: line says "merged by plan
approval" and that closed <closed issue>: the pull request, its merged head SHA and the issue it closed, or "none".

Report one agreement line, "Shadow agreement: <a> of <w>". Of the pull requests that closed <closed issue>, <w>
counts those whose Plan approval: line says "would self-merge yes", and <a> counts those of them whose line also says
"person changed: no".

Read <issues to read> on GitHub. Report as a gap each one that carries the <marker> label and whose body has no Plan
approval: line.
```

## Trivial conflicts

A lead judges and resolves trivial conflicts as
[Approval across merges of the default branch](merging.md#approval-across-merges-of-the-default-branch) says.
Getting them to the person works the same in every run:

- Every "merged" report names each trivial conflict resolved while merging the default branch, with its resolution,
  or says there were none. An epic session's report that its work is done carries its leads'.
- The coordinating session that receives a report passes the conflicts and resolutions to the person in its next
  update, each pull request's once, even when a report repeats them. Nothing waits on an answer: each conflict was
  already resolved.
- The epic session lists every trivial conflict its leads reported again when it relays the epic audit or comments
  its summary of a clean audit, and the milestone session lists every one reported in the milestone again when it
  relays the milestone review. The
  conflicts are not on the pull requests, so after context compaction read a lost report again from the reporting
  session's transcript (`list_events`) before listing them.

## Archiving finished sessions

A coordinating session archives the sessions it started (`archive_session`) once their work is done, and only in
these cases:

- An epic session archives a lead once it has confirmed on GitHub that the lead's pull request merged and its issue is
  closed, and its audit session once it has read the audit report.
- A milestone session archives a standalone issue session once that issue is closed, and an epic session once it has
  reported its work done.

It archives only the sessions it started itself, never their children. It never archives a parked session, a session
waiting on a person, or a failed or stalled one. Before archiving, read the session's state with `get_session`, and
archive it only when its `status_bucket` is neither `working`, `blocked` nor `failed`. A session still finishing its
wrap-up is archived at the next turn or check-in at which it has stopped; when that leaves an archive pending with no
check-in scheduled, schedule one about two hours out. After context compaction, find the sessions with `list_sessions`
(`children: true`).

It names each session it archived, by title and ID, in its next update to the person. Archiving needs no further
approval.

## Waiting

A coordinating session ends its turn while it waits: reports, approval requests and questions arrive as new turns.
While any issue is open, keep exactly one check-in scheduled, about two hours out (`send_later`). At each check-in,
read each running issue on GitHub and each running session with `get_session` (a `status_bucket` of `failed` means its
last turn failed) and `list_events`, send any [reminder](#one-reminder) that is due, report as
[Reporting to the person](#reporting-to-the-person) says, and schedule the next check-in. Cancel the
pending check-in (`delete_trigger`) once nothing is left to wait on.
