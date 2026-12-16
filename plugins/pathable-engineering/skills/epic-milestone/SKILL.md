---
name: epic-milestone
description: Take every draft epic in a GitHub milestone to an epic, one at a time, each in its own cloud session running grill-me, in blocked-by order, then run a read-only consistency review of the epics against the milestone description. Use only when a person runs it on a milestone after to-milestone.
argument-hint: <milestone-url>
disable-model-invocation: true
---

# Take a milestone's drafts to epics

Arguments: `$ARGUMENTS`

The argument is the milestone URL, `https://github.com/<owner>/<repo>/milestone/<number>`.

A person starts this session at the epic-milestone session row of the `orchestrate` skill's
[models and effort](../orchestrate/models-and-effort.md#roles) table. This session coordinates only. It does not
grill, write epics, file, edit, close or comment on issues, or decide anything for the person. The person works in
each draft session directly; this session does not relay their questions.

It keeps no state of its own: it reads everything it needs from GitHub each time, so running it again on the same
milestone picks up the remaining drafts. Terms are in [issue-rules.md](../to-epic/issue-rules.md#terms).

## Sessions this skill starts

Start each as the `orchestrate` skill's
[Starting a session](../orchestrate/parallel-delivery.md#starting-a-session) says, with these rows from
[models and effort](../orchestrate/models-and-effort.md#roles):

| Session | Row | Title |
| --- | --- | --- |
| Draft | Draft session | `Draft #<n>: <title>` |
| Consistency review | Milestone epic review | `Milestone <number> epic review` |

Put the text given below for each in `append_system_prompt`, not in `prompt`.

## 1. Work out the order

1. Read the milestone (`gh api repos/<owner>/<repo>/milestones/<number>`).
2. List its open drafts: open issues in the milestone with no parent whose title starts with `draft:`.

   ```sh
   gh api 'repos/<owner>/<repo>/issues?milestone=<number>&state=open&per_page=100' --paginate \
     --jq '.[] | select(.pull_request == null and .parent_issue_url == null
                        and (.title | startswith("draft:")))
           | [.number, .title] | @tsv'
   ```

3. Read each draft's blocked-by links
   (`gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocked_by`).
4. Order the drafts so that each comes after every open draft that blocks it. Break ties by the lowest issue number,
   without asking. Blockers that are not open drafts do not affect the order.
5. A cycle among drafts stops the run: put it to the person, as in [Asking the person](#asking-the-person), with what
   you see and a recommendation. Otherwise tell the person the order and go on.

## 2. Take each draft to an epic, one at a time

1. Recompute the order from GitHub as in step 1, so drafts filed during the run join the queue in dependency order.
   Take the first.
2. Gather the brief: the URLs of the comments on that draft (hand-off comments,
   `gh api repos/<owner>/<repo>/issues/<n>/comments`), or none; and the epics already settled, which are the issues in
   the milestone that are [epics](../to-epic/issue-rules.md#terms), leaving out any closed as not planned
   (`state_reason` `not_planned`), by URL.
3. Start the draft session. The prompt is exactly:

   ```text
   /pathable-engineering:grill-me delivery <draft URL>
   ```

   The `append_system_prompt` is, filled in:

   ```text
   This session was started by milestone session <this session's ID>, which
   is taking the draft epics of milestone <milestone URL> to epics one at a
   time. Grill the person here on <draft URL>; they run
   /pathable-engineering:to-epic and /pathable-engineering:to-tickets here
   afterwards.
   Hand-off comments on this draft: <each comment URL, or none>.
   Epics already settled in this milestone: <each epic URL, or none>.
   Do not start, grill or edit any other draft. The person tells the
   milestone session when this draft is done. If the pathable-engineering
   skills are not available in this session, report "pathable-engineering
   not loaded" to session <this session's ID> with send_message, tell the
   person, and stop.
   ```

4. End the turn and wait as the `orchestrate` skill's [Waiting](../orchestrate/parallel-delivery.md#waiting) says,
   with the running draft session, then the review session, as what it waits on in place of open issues. At each
   check-in, read the draft's title on GitHub.
5. Go on only when both hold: the person says in this session that the draft is done, and GitHub shows its title
   without `draft:`. If the person says done but the title still starts with `draft:`, tell the person and wait.
   Cancel the pending check-in (`delete_trigger`) once the review report is relayed.
6. Never run two draft sessions at once.

## Asking the person

When this session itself needs a decision (only a cycle, or the draft-title mismatch above), put it to the person as
one clear question: what is being decided, the options, and your recommendation with its reason. Send a push
notification when the session can. Never decide on the person's behalf, even when the answer looks obvious.

## 3. Consistency review

When step 1 finds no open draft left, start the review session with this prompt, filled in:

```text
Read-only consistency review of the epics in milestone <milestone URL>.
Do not change code, commit, push, or create, edit, close, link or comment
on issues or milestones. Read the milestone description, every issue in
the milestone and every sub-issue of those issues, with their blocked-by
links, using read-only gh api. Check and report, with evidence (issue
URLs and quoted text). Leave out every issue closed as not planned
(state_reason not_planned).
1. Every outcome in the milestone description is covered by at least one
   epic.
2. No epic contradicts a guarantee in the milestone description, and every
   epic that touches a guarantee says it keeps it.
3. No two epics claim the same scope.
4. The blocked-by links between epics and between child issues have no
   cycles, and agree with what each epic and child issue says it builds on
   (its scope, implementation approach and what it delivers): every issue
   that uses another's outcome is blocked by it, and no link lacks such a
   reason.
5. No open draft epic and no orphan issue (an open issue in the milestone
   with no parent whose body lacks the epic template's ## Outcome and
   ## Verification headings) remains in the milestone.
6. When the ## Issues section of the repository's .agents/planning.md
   names a risk-tier document, each epic's risk tier names the triggers it
   matched.
```

And this `append_system_prompt`, filled in:

```text
Send your full report to session <this session's ID> with send_message.
Then wait.
```

Relay the report to the person in full. Change nothing, and leave every gap to the person. Point out that the
milestone is then ready for `/pathable-engineering:orchestrate-milestone <milestone URL>` once the person accepts the
review.
