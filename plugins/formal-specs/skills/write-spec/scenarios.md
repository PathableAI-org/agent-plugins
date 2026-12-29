# Scenarios

Fixed questions with expected answers, answered from this skill's files; the definitions of this plugin's agents and of
`requirements:test-reviewer`; the `assess-spec`, `spec-writing`, `requirements:reviewer-request` and
`requirements:assess-tests` skills; and `pathable-engineering:role-common`. They cover the rules that one agent relies
on another to follow. A change that alters a rule on purpose updates that scenario's expected answer in the same pull
request. Never change an expected answer to make a scenario pass when the rule was not meant to change.

Each group names the files or sections it protects. The other `F-` numbers are in the scenarios of
`requirements:reviewer-request`. A new scenario takes the next free number, whichever group or file it joins, and an ID
never changes. No cell holds a `|`, so that a command can take out the IDs and questions alone.

## The request

Protects "Request" in `requirements:reviewer-request`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-01 | A request to the `spec-reviewer` holds `base`, `head` and `round`, and no other field. Does the reviewer stop for the missing ones? | No. Only those three are required; any other field left out means `none`, and the review goes on. |

## Stops for a blind reader

Protects "Blind readers" in `requirements:reviewer-request`, and "Stops for a blind reader" and "A review that cannot be
done" in its `running-reviewers.md` reference.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-06 | The blind reader that a `coverage-reviewer` asked for cannot be started. What does whoever started the reviewer send it, and what does the reviewer reply? | It resumes the reviewer with the reason and writes no reply in the reader's place. The reviewer replies that the review was not done, with the reason and no findings block, and stops. |
| F-07 | A `coverage-reviewer` is resumed with a shortened summary of what the `claim-reader` said. Does it work from the summary? | No. It says that the reply was summarised and asks for the reader's own words. |
| F-08 | A `coverage-reviewer`'s first stop also reports a requirement problem. It is the only reviewer of its kind running, outside the `orchestrate` loop. When does the person hear of the problem, and does the blind reader wait for the answer? | At once. The blind reader does not wait: the problem does not hold back that step. |
| F-09 | How many times does the `coverage-reviewer` stop for a blind reader before its report, and how many times does the `requirements:test-reviewer`? Name the reader of each stop, in order. | The `coverage-reviewer` stops twice, for the `promise-reader` and then the `claim-reader`. The `requirements:test-reviewer` stops once, for the `requirements:test-reader`. |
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

Protects the rule for findings the change did not cause, under "Reply" in `requirements:reviewer-request`, and the
severity rules of the agents that follow it.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-15 | The `translation-reviewer` finds a check that says less than its claim. `base` has the same check and the same sentence, and the change touched nothing the check depends on. What severity does the finding have, and how does it start? | Advisory. It starts with `already there:`. |
| F-16 | A change adds the first claims for a requirement that `base` already holds, and leaves one of its promises uncovered. Is the `coverage-reviewer`'s gap blocking? | No. `base` already made the promise and nothing covered it there, so the gap was there before and is advisory, even though the change adds the contract's first claims. |

## The skills that start reviewers

Protects the review step of `write-spec`, and how `assess-spec` runs its agents, in the `assessment-rules.md` reference
of `requirements:assess-tests`.

| ID | Question | Expected answer |
| --- | --- | --- |
| F-25 | In `write-spec`, a claim changed after review round 1, and round 2 ends with one finding still open. Which reviewers ran in round 2, does a third round start, and where does the finding go? | The same three as in round 1: `spec-reviewer`, `coverage-reviewer` and `translation-reviewer`. No third round starts. The finding goes in the pull request body as an open question. |
| F-26 | In the review step of `write-spec`, a reviewer returns a finding marked `already there`, outside the slice. What does the lead do with it? | It leaves it, and names it under Open questions in the pull request body. |
| F-28 | `assess-spec` runs three parts. The first `coverage-reviewer` to reply reports a requirement problem at its first stop. When does the person hear of it, and does the assessment wait for the answer? | Once every `coverage-reviewer` has made its first reply, so that all parts' problems arrive together, and before the report. The assessment goes on without waiting, and lists what depends on the answer as waiting. |
