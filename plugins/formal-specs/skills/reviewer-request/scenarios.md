# Scenarios

Fixed questions with expected answers, answered from this skill's files; the definitions of this plugin's agents; the
`write-spec`, `write-requirement`, `write-operations-expectation`, `assess-spec`, `assess-tests`, `claim-coverage` and
`spec-writing` skills; and `pathable-engineering:role-common`. They cover the rules that one agent relies on another to
follow. A change that alters a rule on purpose updates that scenario's expected answer in the same pull request. Never
change an expected answer to make a scenario pass when the rule was not meant to change.

Each group names the files or sections it protects. A new scenario takes the next free number, whichever group it joins,
and an ID never changes. No cell holds a `|`, so that a command can take out the IDs and questions alone.

## The request

Protects [Request](SKILL.md#request), [What you find yourself](SKILL.md#what-you-find-yourself) and
[Later rounds](SKILL.md#later-rounds).

| ID | Question | Expected answer |
| --- | --- | --- |
| F-01 | A request to the `spec-reviewer` holds `base`, `head` and `round`, and no other field. Does the reviewer stop for the missing ones? | No. Only those three are required; any other field left out means `none`, and the review goes on. |
| F-02 | A request to the `requirements-reviewer` lists `files` and gives a commit SHA as `head`. What does the reviewer do? | It replies with that and stops: `files` and `head: none` come together. |
| F-03 | Neither the planning file nor `locations` says where a reviewer's subject lives. What does the reviewer do when the request has `files`, and what when it has none? | With `files`, it reviews those files and names each check it could not do, under `Limits` or otherwise as an advisory finding. Without them, it replies with the missing section and stops. |
| F-04 | The `task` passed to a `formal-specs` reviewer says which claim its author is least sure about. Does the reviewer look harder at that claim, and what does it use `task` for? | No. `task` never changes what it looks for or how it judges it. It reads `task` only when it is about to put a question to the person, and drops the question when `task` already records the answer. |

## Stops for a blind reader

Protects [Blind readers](SKILL.md#blind-readers), and [Stops for a blind reader](running-reviewers.md#stops-for-a-blind-reader)
and [A review that cannot be done](running-reviewers.md#a-review-that-cannot-be-done) in running-reviewers.md.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-05 | A `test-reviewer` replies with a `blind pass` block that has two `prompt` lines. What does whoever started it start, with what prompt, and what happens with the replies? | A new `test-reader` for each prompt line, whose prompt is that file's whole content and nothing else. Then it resumes the same `test-reviewer` once, with both replies word for word, each beside its prompt's path. |
| F-06 | The blind reader that a `coverage-reviewer` asked for cannot be started. What does whoever started the reviewer send it, and what does the reviewer reply? | It resumes the reviewer with the reason and writes no reply in the reader's place. The reviewer replies that the review was not done, with the reason and no findings block, and stops. |
| F-07 | A `coverage-reviewer` is resumed with a shortened summary of what the `claim-reader` said. Does it work from the summary? | No. It says that the reply was summarised and asks for the reader's own words. |
| F-08 | A `coverage-reviewer`'s first stop also reports a requirement problem. It is the only reviewer of its kind running, outside the `orchestrate` loop. When does the person hear of the problem, and does the blind reader wait for the answer? | At once. The blind reader does not wait: the problem does not hold back that step. |
| F-09 | How many times does the `coverage-reviewer` stop for a blind reader before its report, and how many times does the `test-reviewer`? Name the reader of each stop, in order. | The `coverage-reviewer` stops twice, for the `promise-reader` and then the `claim-reader`. The `test-reviewer` stops once, for the `test-reader`. |
| F-10 | `write-spec` starts the `translation-reviewer`, and it replies twice without its core marker. Does the lead do that review itself, and what does it tell the person? | It never does the review itself. It tells the person that the review was not done, with the reason. |

## Who reports what

Protects the `who-reports.md` reference of the `spec-writing` skill.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-11 | In the review step of `write-spec`, a requirement promises something that no claim or visible-outcomes row covers. Which reviewer reports it, and what does the `spec-reviewer` do when it notices? | The `coverage-reviewer` reports it. The `spec-reviewer` leaves it out. |
| F-12 | Nothing holds an accepted claim, and Limits does not list it. The `spec-reviewer`, `coverage-reviewer` and `translation-reviewer` all run. Which one raises the finding? | The `translation-reviewer`. |
| F-13 | A claim contradicts a requirement. The change touches neither the claim's sentence nor anything that holds it. The `spec-reviewer` and the `coverage-reviewer` both run, with no `subject`. Which one reports it, and which one if the change had reworded the claim? | The `coverage-reviewer`, since the claim is not touched. If the change had reworded it, the `spec-reviewer`. |
| F-14 | A check restates the model. Which agent raises that when the `spec-reviewer` runs, and where does it show when it does not run? | The `spec-reviewer` raises it. Without that reviewer, the `spec-checker` lists it under `Worth`. |

## What blocks

Protects the rule for findings the change did not cause in [Reply](SKILL.md#reply), the severity rules of the agents that
follow it, [A successful cheat](running-reviewers.md#a-successful-cheat), and
[Likely mistakes](../claim-coverage/SKILL.md#likely-mistakes) in `claim-coverage`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-15 | The `translation-reviewer` finds a check that says less than its claim. `base` has the same check and the same sentence, and the change touched nothing the check depends on. What severity does the finding have, and how does it start? | Advisory. It starts with `already there:`. |
| F-16 | A change adds the first claims for a requirement that `base` already holds, and leaves one of its promises uncovered. Is the `coverage-reviewer`'s gap blocking? | No. `base` already made the promise and nothing covered it there, so the gap was there before and is advisory, even though the change adds the contract's first claims. |
| F-17 | A change adds the line `Tests have moved over to the spec.` to the planning file. One test that the change does not touch still cites a requirement. Is the `test-reviewer`'s finding about it blocking? | Yes. The change caused it, by adding the line while a test still cites a contract. |
| F-18 | The `claim-breaker` finds a likely cheat on a claim in a later round. The previous round's tests would have missed it too, and it is not one of its earlier findings. Is it blocking? | No, it is advisory. In a later round a likely cheat blocks only when the last fix opened it, or when it is a previous blocking finding that still wins. |
| F-19 | The `claim-breaker` calls a cheat likely. The `test-reviewer` accepts the cheat and calls it not likely. What does the gap count as, and does the person have to accept it? | A reported-only gap, with both views in the report. It needs no answer from the person. |
| F-20 | Outside the loop, the `claim-breaker` reports a successful cheat while the `test-reviewer` is still at work. When does the `test-reviewer` get it, and what does the entry leave out? | After it has given its report, when it is resumed with only the `cheats` field. The entry gives the claim, the code and the case, and leaves out what the `claim-breaker` concluded. |

## What goes to the person

Protects the questions, requirement problems and claim problems in [Reply](SKILL.md#reply).

| ID | Question | Expected answer |
| --- | --- | --- |
| F-21 | A `formal-specs` reviewer meets a choice that only the person can settle. It is neither a requirement problem nor a claim problem. Where in the reply does it go, and what comes with the question? | Under `escalation`, as its own item marked `for the person`, with the options, what each changes, and a recommendation with its reason. It is not a finding. |
| F-22 | The `test-reviewer` finds that careful readers would test a claim in two ways. The requirement it serves is clear. What does it report, and which reading does it recommend? | A claim problem under `escalation`, with the claim's own words, each reading with a case whose result differs, and what waits. It recommends no reading and proposes no wording. |
| F-23 | The `claim-breaker` finds that a claim can be read in two ways, and that the requirement the claim serves has the same problem. Does it report a claim problem? | No. It reports the requirement problem instead. |
| F-24 | The `requirements-reviewer` was started on a changed requirement file, and careful readers would expect different outcomes from one of its sentences. Is that a requirement problem or a finding? | A finding: a defect in a file it was started to review is not a requirement problem. |

## Tests that cite nothing

Protects [Spec claim or implementation rule](../claim-coverage/SKILL.md#spec-claim-or-implementation-rule) in
`claim-coverage`, and [stated-claims.md](stated-claims.md) with what the two agents that take the field do with it.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-29 | A new test protects a rule that only this implementation has: a rewrite in another stack would not have to keep it. Another module depends on the rule. What does the test cite, and what does it carry instead? | It cites no ID, and there is no ID format or list for such rules. Its title states the rule in plain words, and a comment beside it says who depends on the rule when that is not obvious. |
| F-30 | The `claim-breaker` is given a claim in words, with a test that cites no ID. What does it judge the test against, and what does it do before and after the code is built? | Against the stated sentence, never the test's title or its assertions. Before the code is built, it looks for code that passes the named test and breaks the claim. Once the code is built, it plants a bug that breaks the claim and sees whether the named test catches it. |
| F-31 | A changed product test cites no ID, and the request states no claim for it. What does the `claim-breaker` report about that test? | It lists the test under `No claim given`, and runs nothing for it. The line is no finding. |

## The skills that start reviewers

Protects the review steps of `write-spec`, `write-requirement` and `write-operations-expectation`, and how `assess-spec`
and `assess-tests` run their agents, in the `assessment-rules.md` reference of `assess-spec`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-25 | In `write-spec`, a claim changed after review round 1, and round 2 ends with one finding still open. Which reviewers ran in round 2, does a third round start, and where does the finding go? | The same three as in round 1: `spec-reviewer`, `coverage-reviewer` and `translation-reviewer`. No third round starts. The finding goes in the pull request body as an open question. |
| F-26 | In the review step of `write-spec`, a reviewer returns a finding marked `already there`, outside the slice. What does the lead do with it? | It leaves it, and names it under Open questions in the pull request body. |
| F-27 | In `write-operations-expectation`, the reviewer returns two findings: a misspelled word, and a condition whose fix would narrow the scope of the expectation. What does the lead do with each? | It fixes the misspelling, which is a slip, and puts the change of scope to the person. |
| F-28 | `assess-spec` runs three parts. The first `coverage-reviewer` to reply reports a requirement problem at its first stop. When does the person hear of it, and does the assessment wait for the answer? | Once every `coverage-reviewer` has made its first reply, so that all parts' problems arrive together, and before the report. The assessment goes on without waiting, and lists what depends on the answer as waiting. |
