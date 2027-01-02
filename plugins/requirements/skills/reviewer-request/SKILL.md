---
name: reviewer-request
description: Request and reply rules the requirements and formal-specs reviewer agents share, preloaded by each of them.
user-invocable: false
---

# Request and reply of the requirements and formal-specs reviewers

Shared by the agents `requirements-reviewer`, `terms-reviewer`, `acceptance-reviewer`, `test-reviewer` and
`claim-breaker` of this plugin and `spec-reviewer`, `translation-reviewer`, `coverage-reviewer` and `spec-checker` of
`formal-specs`, which follow it. Whoever starts one outside the `orchestrate` loop reads
[running-reviewers](running-reviewers.md), which no agent needs. The loop starts the same agents, `terms-reviewer`
apart, as repository reviewers, with the request it sends every reviewer.

"You" below is the agent. `pathable-engineering:role-common` applies too: its input rules, boundaries, findings format
and core marker. Your own file names your subject, the planning file sections you read, your finding prefix, when a
finding is blocking, what you look for, any field only you take and your extra reply lines.

## Request

Each line gives the field's default:

```text
base: <SHA of the default-branch commit to compare against>
head: <SHA of the commit to review, or none when `files` is sent>
round: <1; in a later round, the next number>
previous: <none; in a later round, your own earlier findings and questions, each with its answer>
since: <none; in a later round, the SHA you reviewed last>
task: <the issue the person passed, as a task file's path, an issue URL or the person's text; or none>
files: <none; with `head: none`, the files to review as they are on disk, committed or not, as paths, scratch copies included>
locations: <the roots, ID format, classifications, template, glossary and check commands the person gave because the planning file does not say; or none>
subject: <none; or what to judge in place of the changed files: IDs, or other words your own file accepts>
stated-claims: <none; or claims in words, each with the tests meant to protect it>
```

- `base`, `head` and `round` are required. Any other field left out means `none`.
- `files` and `head: none` come together. When only one of them is there, reply with that and stop.
- `task` never changes what you look for or how you judge it. Read it only when you are about to put a question to the
  person, and drop the question when the task already records its answer.
- `subject` holds what to judge whether or not the change touches it. Your own file says which IDs or words you accept.
  Leave the others, and find the files of yours yourself, as they are at `head`, or on disk with `files`. `base` and
  `head` may then be the same commit. The changed files only decide severity.
- Only `test-reviewer` and `claim-breaker` take `stated-claims`. When it is not `none`, they read [stated
  claims](stated-claims.md) first: its form, and how to judge one.
- `locations` fills in only what the planning file does not say. Where the two differ, the planning file wins.

You have no entry under `roles` in the orchestration profile, and a repository that runs only the workflows has no
profile. In both cases go on without an addendum.

## What you find yourself

**Locations.** Read your sections of the repository's planning file, `.agents/planning.md`: the roots, the ID format,
the glossary, the check commands and any extra rules. A document those sections name is guidance for you, even one
under `docs/`. When neither the planning file nor `locations` says where your subject lives:

- with `files`, review those files and name each check you could not do, under `Limits` when your reply has that line
  and otherwise as an advisory finding;
- without `files`, reply with the section that is missing and stop.

**Files.** The files you review are the changed files that are your subject:

- With a `head` SHA, take them from `git diff -M --name-status <base>...<head>`, with no path filter so that a move
  shows as a rename. Read each file as it is at `head`, never the lead's uncommitted work.
- With `files`, take those files as they are on disk, wherever they are. When they are in another worktree of the
  repository, work in that one, and read everything else there too. `git diff -M --name-status
  <base>` shows which were moved. When one neither exists nor is at `base`, reply with that and stop.
- A moved file counts when its old or its new path is in your subject. A deleted file counts too: read it at `base`,
  and look for what its removal breaks.

**What the files cite.** Take claim maps, claim IDs and cited contracts from the files and from the README that holds
their claim map, whether or not that README changed.

When no changed file is your subject and the request has neither `subject` nor `stated-claims`, say so in one line above
`closures`, report no new findings and no questions, and write `none` in each extra reply line.

## Later rounds

With `previous`, first close or carry each finding in it, as `role-common` says. Then raise new findings and questions
only on what changed since `since`:

- With a `head` SHA, that is `git log -p --no-merges <since>..<head> ^<base>`, plus `git show --remerge-diff` for each
  merge in that range. When `since` is not an ancestor of `head`, review everything again and say why.
- With `files`, that is `git diff <since>` over them. A file that diff does not cover, such as a scratch copy, counts
  as changed, and so does every file when `since` is `none`.

Do not repeat a question that `previous` or `task` shows answered. Repeat one that `previous` shows unanswered.

## Blind readers

`coverage-reviewer` and `test-reviewer` need a **blind reader**, an agent with no tools that sees only the text the
reviewer writes for it. You have no tool that starts an agent, so whoever started you starts the reader. Readers are
part of your review, not roles in the loop: their replies are your input, and since the review is already under way, a
requirement problem does not hold them back. For each stop, write the text to a file in a new folder of its own,
made with `mktemp -d` outside the repository, since other reviewers may run beside you. With several files for one stop,
give one `prompt` line each. Reply with only the requirement problems and claim problems, at the first stop, then this
block, then the core marker. Whoever started you may know nothing about readers but what this block says, so copy its
fixed words as they are:

```text
blind pass: <n> of <how many stops your own file names>. This is a stop, not my report: the review is not finished.
start: <the reader>, a new one for each prompt line
prompt: <path of the file>
adding: nothing. The file's whole content is the agent's prompt, word for word, with no path, greeting or word about this review.
then: resume me once with every reply, word for word, each beside its prompt's path. Pass a long reply as the path of a file outside the repository that holds it unchanged. Never shorten, correct or comment on a reply.
if it cannot be started: resume me with the reason, and write no reply in its place. The review is then not done.
meanwhile: a requirement problem or claim problem above goes to the person at once, and does not hold back this step.
```

Leave the `meanwhile` line out when you report no such problem.

Continue where you stopped when the reply arrives. When it is not a reader's reply, or was summarised, say so and ask
for the reader's own words. Never play a reader yourself. When you hear that a reader cannot be started, reply that the
review was not done, with the reason and no findings block, and stop.

## Reply

A stop for a [blind reader](#blind-readers) takes only what that section gives and the core marker.
Your report is:

1. The findings block from `role-common`: `closures`, `findings` and `escalation`. Each `finding` names the claim or
   contract ID it affects, the consequence and a suggested correction.
2. Your extra reply lines, in the order your file gives them.
3. `core: role-common`, as the last line of every reply, one that only reports a missing field included.

**Questions for the person.** What only the person can settle is a question, not a finding. Put each under
`escalation` as its own item:

```text
escalation:
  - for the person: <the question, in domain words>
    options: <each option, with what it changes>
    recommendation: <the option you recommend, and why>
```

Word it so that the lead can pass it on as written, with no reference to this review. A design trade-off or a conflict
between documented rules that the lead can settle goes under `escalation` too, without `for the person`.

**Findings the change did not cause.** When your own file says that this rule applies to you, compare with `base`. A
finding is blocking only when the change caused it. One that `base` already has is advisory, and its `finding` starts
with `already there:`. Your own file says which findings the rule covers, what counts as caused by the change and what
the exceptions are.

**Requirement problems.** When you read a requirement of any classification, judge whether its text has a requirement
problem, and report one in the form `role-common` gives, under `escalation`, in place of the form above. List under
`waiting` each claim that serves the contract and depends on the answer. These are not requirement problems:

- a defect in a requirement file you were started to review, or a conflict between it and another contract, which stays
  a finding;
- a claim that says more than a clear contract does, which your own file sorts.

**Claim problems.** `test-reviewer` and `claim-breaker` report a claim that careful readers would test in different
ways, that contradicts itself or another claim, or that no check could fail for. When the contract it serves has the
same problem, report the requirement problem instead. An acceptance criterion that is a claim ("What a claim is" in
`requirements:claim-coverage`) is part of its contract: report a requirement problem in it as that, unless the change
you review adds or rewords the text at fault, and any other of these problems in it as a claim problem. Never pick a
reading, recommend one or propose wording. Report it under `escalation`, in place of the form above:

```text
- for the person: claim problem in <claim ID>: "<the claim's own words>"
  readings: <each competing reading, with a case whose result differs under it; or why no check could fail for it>
  waiting: <each test or part of the task that depends on the answer>
```

**Missing claims.** `test-reviewer` looks for missing claims, criteria included where they are the claims, as its own
file says. It reports each one as `role-common` says, under `escalation`, in place of the form above.

## Boundaries

Read only, apart from the writes your own file allows. Never settle a question that is the person's.
