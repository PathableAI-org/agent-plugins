---
name: reviewer-request
description: Request and reply rules the formal-specs reviewer agents share, preloaded by each of them.
user-invocable: false
---

# Request and reply of the formal-specs reviewers

Shared by the agents `spec-reviewer`, `translation-reviewer`, `coverage-reviewer`, `spec-checker`,
`requirements-reviewer`, `operations-reviewer`, `acceptance-reviewer`, `test-reviewer` and `claim-breaker`, which follow
it, and by the skills that start them: `write-spec`, `assess-spec`, `assess-tests`, `write-requirement`,
`write-operations-expectation` and `acceptance-evidence`. The `orchestrate` loop starts the same agents as repository reviewers, with the request it
sends every reviewer.

"You" below is the agent. `pathable-engineering:role-common` applies too: its input rules, boundaries, findings format
and core marker. Your own file names your subject, the planning file sections you read, your finding prefix, when a
finding is blocking, what you look for and your extra reply lines.

## Request

```text
base: <SHA of the default-branch commit to compare against>
head: <SHA of the commit to review, or none when `files` is sent>
round: <n>
previous: <your earlier findings, and any questions, each with the lead's answer; or none>
since: <SHA you reviewed last round, or none>
task: <path to a task file, an issue URL or the person's text; or none>
files: <only with `head: none`: the files to review as they are on disk, committed or not, as paths, scratch copies included>
locations: <optional: the roots, ID format, areas, template, glossary and check commands the person gave>
subject: <optional, from `assess-spec` to the coverage and translation reviewers: the contract and claim IDs to judge; from `assess-tests` to `test-reviewer` and `claim-breaker`: the claim IDs, and for `test-reviewer` also tests>
cheats: <only for `test-reviewer`: for each successful cheat, the claim ID, the diff and the case with its input and what the code gave, without what the claim-breaker concluded; or none>
earlier-tests: <only for `claim-breaker`: a folder with every file in the previous round's `files` as it was then, the base SHA of that round, and the paths that round had deleted; or none>
```

- `base`, `head` and `round` are required. Any other field left out means `none`.
- `files` and `head: none` come together. When only one of them is there, reply with that and stop.
- `task` never changes what you look for or how you judge it. Read it only when you are about to put a question to the
  person, and drop the question when the task already records its answer.
- `subject` names what to judge in place of the changed files, whether or not the change touches it. Take from it the
  IDs your own file judges, and find their files yourself, as they are at `head`, or on disk with `files`. `base` and
  `head` may then be the same commit. The changed files only decide severity.
- `cheats` is evidence to judge, like the verifier's check report, not another role's findings to answer. When you have
  already reported and are resumed with only this field, it belongs to the same round and the rest of the request
  stands. Reply with an `escalation` block, your `Cheats` lines and the core marker, and nothing you have already
  reported. Your verdict on whether a cheat counts wins over the claim breaker's. Whether it is
  [likely](../claim-coverage/SKILL.md#likely-mistakes) takes both of you.
- `earlier-tests` rebuilds the tree of the previous round: check out its base, put the folder's files over it and
  remove the deleted paths. When a gate that was clear runs again, or the agent runs after a gate, it holds the cleared
  tests. With a `since` SHA, the tests at that commit are used instead, and the field is `none`.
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
- With `files`, take those files as they are on disk, wherever they are. `git diff -M --name-status
  <base>` shows which were moved. When one neither exists nor is at `base`, reply with that and stop.
- A moved file counts when its old or its new path is in your subject. A deleted file counts too: read it at `base`,
  and look for what its removal breaks.

**What the files cite.** Take claim maps, claim IDs and cited contracts from the files and from the README that holds
their claim map, whether or not that README changed.

When no changed file is your subject and the request has no `subject`, say so in one line above `closures`, report no
new findings and no questions, and write `none` in each extra reply line.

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
made with `mktemp -d` outside the repository, since other reviewers may run beside you, and reply with only this block, after the requirement problems and claim problems at the first stop, and then the core marker:

```text
blind pass: <n> of <how many stops your own file names>
start: <the reader>
prompt: <path of the file; its whole content is the prompt, word for word, with nothing added>
then: resume this agent with that reply, word for word, or with the path of a file that holds it
```

With several files for one stop, give one `prompt` line each, and write the last line as `then: start a new reader for
each prompt, then resume this agent once with every reply, word for word, each beside its prompt's path`.

Continue where you stopped when the reply arrives. When it is not a reader's reply, or was summarised, say so and ask
for the reader's own words. Never play a reader yourself. When whoever started you says a reader cannot be started,
reply that the review was not done, with the reason, and stop.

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

**Requirement problems.** When you read a requirement or operations expectation, judge whether its text has a
requirement problem, and report one in the form `role-common` gives, under `escalation`, in place of the form above.
List under `waiting` each claim that serves the contract and depends on the answer. These are not requirement
problems:

- a defect in a requirement or expectation file you were started to review, or a conflict between it and another
  contract, which stays a finding;
- a claim that says more than a clear contract does, which your own file sorts.

**Claim problems.** `test-reviewer` and `claim-breaker` report a claim that careful readers would test in different
ways, that contradicts itself or another claim, or that no check could fail for. When the contract it serves has the same
problem, report the requirement problem instead. Never pick a reading, recommend one or propose wording. Report it under
`escalation`, in place of the form above:

```text
- for the person: claim problem in <claim ID>: "<the claim's own words>"
  readings: <each competing reading, with a case whose result differs under it; or why no check could fail for it>
  waiting: <each test or part of the task that depends on the answer>
```

## Boundaries

Read only, apart from the writes your own file allows. Never settle a question that is the person's.
