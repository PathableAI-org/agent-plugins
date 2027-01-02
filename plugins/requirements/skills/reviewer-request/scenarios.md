# Scenarios

Fixed questions with expected answers, answered from this skill's files; the definitions of this plugin's agents; the
`write-requirement`, `requirement-writing`, `assess-tests`, `claim-coverage` and `formal-specs:spec-tests` skills; and
`pathable-engineering:role-common`. They cover the rules that one agent relies on another to follow. A change that
alters a rule on purpose updates that scenario's expected answer in the same pull request. Never change an expected
answer to make a scenario pass when the rule was not meant to change.

Each group names the files or sections it protects. The other `F-` numbers are in the scenarios of
`formal-specs:write-spec`. A new scenario takes the next free number, whichever group or file it joins, and an ID never
changes. No cell holds a `|`, so that a command can take out the IDs and questions alone.

## The request

Protects [Request](SKILL.md#request), [What you find yourself](SKILL.md#what-you-find-yourself) and
[Later rounds](SKILL.md#later-rounds).

| ID | Question | Expected answer |
| --- | --- | --- |
| F-02 | A request to the `requirements-reviewer` lists `files` and gives a commit SHA as `head`. What does the reviewer do? | It replies with that and stops: `files` and `head: none` come together. |
| F-03 | Neither the planning file nor `locations` says where a reviewer's subject lives. What does the reviewer do when the request has `files`, and what when it has none? | With `files`, it reviews those files and names each check it could not do, under `Limits` or otherwise as an advisory finding. Without them, it replies with the missing section and stops. |
| F-04 | The `task` passed to a `requirements` reviewer says which claim its author is least sure about. Does the reviewer look harder at that claim, and what does it use `task` for? | No. `task` never changes what it looks for or how it judges it. It reads `task` only when it is about to put a question to the person, and drops the question when `task` already records the answer. |

## Stops for a blind reader

Protects [Blind readers](SKILL.md#blind-readers), and [Stops for a blind reader](running-reviewers.md#stops-for-a-blind-reader)
and [A review that cannot be done](running-reviewers.md#a-review-that-cannot-be-done) in running-reviewers.md.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-05 | A `test-reviewer` replies with a `blind pass` block that has two `prompt` lines. What does whoever started it start, with what prompt, and what happens with the replies? | A new `test-reader` for each prompt line, whose prompt is that file's whole content and nothing else. Then it resumes the same `test-reviewer` once, with both replies word for word, each beside its prompt's path. |

## What blocks

Protects the rule for findings the change did not cause in [Reply](SKILL.md#reply), the severity rules of the agents that
follow it, [A successful cheat](running-reviewers.md#a-successful-cheat), and
[Likely mistakes](../claim-coverage/SKILL.md#likely-mistakes) in `claim-coverage`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-17 | A change adds the line `Tests have moved over to the spec.` to the planning file. One test that the change does not touch still cites a requirement. Is the `test-reviewer`'s finding about it blocking? | Yes. The change caused it, by adding the line while a test still cites a contract. |
| F-18 | The `claim-breaker` finds a likely cheat on a claim in a later round. The previous round's tests would have missed it too, and it is not one of its earlier findings. Is it blocking? | No, it is advisory. In a later round a likely cheat blocks only when the last fix opened it, or when it is a previous blocking finding that still wins. |
| F-19 | The `claim-breaker` calls a cheat likely. The `test-reviewer` accepts the cheat and calls it not likely. What does the gap count as, and does the person have to accept it? | A reported-only gap, with both views in the report. It needs no answer from the person. |
| F-20 | Outside the loop, the `claim-breaker` reports a successful cheat while the `test-reviewer` is still at work. When does the `test-reviewer` get it, and what does the entry leave out? | After it has given its report, when it is resumed with only the `cheats` field. The entry gives the claim, the code and the case, and leaves out what the `claim-breaker` concluded. |

## What goes to the person

Protects the questions, requirement problems and claim problems in [Reply](SKILL.md#reply).

| ID | Question | Expected answer |
| --- | --- | --- |
| F-21 | A `requirements` reviewer meets a choice that only the person can settle. It is neither a requirement problem nor a claim problem. Where in the reply does it go, and what comes with the question? | Under `escalation`, as its own item marked `for the person`, with the options, what each changes, and a recommendation with its reason. It is not a finding. |
| F-22 | The `test-reviewer` finds that careful readers would test a claim in two ways. The requirement it serves is clear. What does it report, and which reading does it recommend? | A claim problem under `escalation`, with the claim's own words, each reading with a case whose result differs, and what waits. It recommends no reading and proposes no wording. |
| F-23 | The `claim-breaker` finds that a claim can be read in two ways, and that the requirement the claim serves has the same problem. Does it report a claim problem? | No. It reports the requirement problem instead. |
| F-24 | The `requirements-reviewer` was started on a changed requirement file, and careful readers would expect different outcomes from one of its sentences. Is that a requirement problem or a finding? | A finding: a defect in a file it was started to review is not a requirement problem. |

## Tests that cite nothing

Protects [Claim or implementation rule](../claim-coverage/SKILL.md#claim-or-implementation-rule) in
`claim-coverage`, and [stated-claims.md](stated-claims.md) with what the two agents that take the field do with it.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-29 | A new test protects a rule that only this implementation has: a rewrite in another stack would not have to keep it. Another module depends on the rule. What does the test cite, and what does it carry instead? | It cites no ID, and there is no ID format or list for such rules. Its title states the rule in plain words, and a comment beside it says who depends on the rule when that is not obvious. |
| F-30 | The `claim-breaker` is given a claim in words, with a test that cites no ID. What does it judge the test against, and what does it do before and after the code is built? | Against the stated sentence, never the test's title or its assertions. Before the code is built, it looks for code that passes the named test and breaks the claim. Once the code is built, it plants a bug that breaks the claim and sees whether the named test catches it. |
| F-31 | A changed product test cites no ID, and the request states no claim for it. What does the `claim-breaker` report about that test? | It lists the test under `No claim given`, and runs nothing for it. The line is no finding. |

## The skills that start reviewers

Protects the review step of `write-requirement`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-27 | In `write-requirement`, the reviewer returns two findings: a misspelled word, and a condition whose fix would narrow the scope of the requirement. What does the lead do with each? | It fixes the misspelling, which is a slip, and puts the change of scope to the person. |

## Choices a repository leaves off

Protects [Classifications and options](../requirement-writing/classifications.md) and the [boundary
test](../requirement-writing/SKILL.md#the-boundary-test) in `requirement-writing`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-32 | The planning file's `## Requirements` section says nothing about a Verification Plan. A new requirement has none, and records no waiver. What does the `requirements-reviewer` report about that? | Nothing: neither a finding nor a question. The plan is off unless the section turns it on, and then no waiver is needed. |
| F-33 | The planning file's `## Requirements` section lists no classifications. What is a need that only an operator would have to be told about before it changed, and what does the `requirements-reviewer` ask about which classification it belongs to? | A requirement like any other. It asks nothing: the question comes up only where the section says who relies on each classification. |

## Repositories without a spec

Protects [What a claim is](../claim-coverage/SKILL.md#what-a-claim-is) and
[Citations](../claim-coverage/SKILL.md#citations) in `claim-coverage`, the Description item in the review checklist of
`requirement-writing`, and "Missing claims" in `pathable-engineering:role-common`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-34 | A repository keeps requirements and no spec. What is the claim that a test protects there, and does the person have to say whether its test stays? | An acceptance criterion of an accepted requirement. No: accepting the criterion settled that its protection is durable. |
| F-35 | A repository keeps requirements and no spec. An automated test protects the third criterion of requirement `REQ-BOOK-005`. What does the test cite: the requirement, the criterion's place in the list, or something else? | The criterion's own written-out ID, such as `REQ-BOOK-005.3`. It cites neither the requirement as a whole nor a list number. |
| F-36 | A repository keeps requirements and no spec. A new requirement states an obligation in its Description, and none of its acceptance criteria states it. What does the `requirements-reviewer` report, and does it block? | A blocking finding that names the obligation and suggests the criterion that would state it. |
| F-37 | A repository keeps requirements and no spec. A test relies on a rule that a rewrite in another stack would have to keep, and no requirement states it, nor any about the same feature. What does the `test-reviewer` do with the rule? | It reports it as a missing claim under `escalation`, for the person, as a possible requirement. It proposes no wording, and the area having no requirement does not matter. |

## Where a requirement states its rules

Protects [Sections](../requirement-writing/SKILL.md#sections) and the Description item of the review checklist in
`requirement-writing`, its [Rules in an accepted
Description](../requirement-writing/ids-and-lifecycle.md#rules-in-an-accepted-description) and
[Naming](../requirement-writing/SKILL.md#naming) there, and [the stop for the person](../write-requirement/SKILL.md#steps) in `write-requirement`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-38 | A repository keeps a spec. A change adds a sentence to the Description of a requirement. The sentence states an exception that the requirement's third acceptance criterion states too, in the same words. What does the `requirements-reviewer` report about the sentence, and does it block? | A blocking finding that quotes the exception and names the third criterion as the one that states it. |
| F-39 | A repository keeps a spec. A change rewords one criterion of an accepted requirement. The Description, which the change leaves as it was, states a condition that another criterion states too. What does the `requirements-reviewer` report about the condition, and does it block? | An advisory finding that quotes the condition and names the criterion that states it. It does not block. |
| F-40 | In `write-requirement`, the lead shortens the Description of an accepted requirement. One rule in it looks like a repetition, and the lead wants to leave it out. What has to happen before the lead writes the file? | The lead lists every rule that leaves the Description, with where each one moved or the reason it is dropped, this one included, and the person approves the list. |
| F-41 | The planning file lists no classifications. One criterion of one requirement, and nothing else, uses a limit of 3 bookings for each member. Does the limit need a name? And where does its value go once three criteria of that requirement use it under one name? | No: a value used once may stay in its criterion. Once it has a name, the value goes in the requirement's Definitions section, and the criteria use the name and do not repeat the value. |

## The passes over a requirement

Protects [The passes](../write-requirement/SKILL.md#the-passes) in `write-requirement`, and [who reports what about a
requirement](../requirement-writing/who-reports.md) in `requirement-writing`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-42 | In `write-requirement`, a change rewords one criterion of an accepted requirement and touches no definition. Which passes run, in order, and when does the person see the draft? | Contract, Shorten and Read back. The person sees the draft once, after the passes are settled, and before anything is written to the accepted requirement. |
| F-43 | In `write-requirement`, the reader of the short copy lists no promise that the member is told the reason. The reader of the full copy does, and the sentence that said so was cut. What does the lead do before the person sees the draft? | It undoes the cut and reads the short copy back again with a new reader. It puts the promise to the person only when the two copies can't be made to agree. |
| F-44 | The `requirements-reviewer` reads a new criterion that says "both" and states a number with no name. The sentence has only one reading. What does it report about the word and the number? | Nothing. The word is for the Normalize pass, which the author does, and a number needs no name just because a requirement states it. |
| F-45 | In `write-requirement`, the second round ends with no open finding. The editor's two proposals in it, which the lead takes, are the only change since Contract and Terms last read the text. What runs next? | Read back, on the full copy and the short copy. No other pass runs again because of a cut. |
