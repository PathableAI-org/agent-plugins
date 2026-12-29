---
name: assess-tests
description: Assess whether a repository's tests protect its claims - those of its spec, or the acceptance criteria of its requirements where it keeps no spec - and report without changing anything. Use when a person asks which claims the tests protect, whether a test protects a claim they give in their own words, whether a suite can be trusted, what a diff or commit does to that, or which tests could go. Inside an orchestrate task the profile's reviewers do this; whether the spec states its requirements is formal-specs:assess-spec's, and planning, writing or fixing tests is claim-coverage's.
---

# Assess the tests

You run two agents and give the person one report. `requirements:test-reviewer` judges by reading, and
`requirements:claim-breaker` by running code that breaks a claim.

Read [assessment-rules](assessment-rules.md) first, and again after context compaction. Its rules hold in
every step below, and this file adds to them.

Read `## Specs`, `## Requirements` and `## Tests` in the repository's planning file (`.agents/planning.md`) for the spec
root, the requirement roots, the glossary, where tests live, how they cite a claim, the pending mark and the accepted
gaps. Without a `## Tests` section, follow the tests already there. [What a claim
is](../claim-coverage/SKILL.md#what-a-claim-is) says whether the claims are the spec's or the acceptance criteria. Where
the repository keeps a spec, load `formal-specs:spec-tests` too. Ask the person for the roots when nothing gives them,
and pass their answer as `locations`. When the repository has neither a spec with a claim map nor requirements, say so
and stop.

"Tests" below includes types, type tests and stored constraints that cite a claim.

## 1. List the claims

Turn what the person gave into one list of claim IDs, each with its file and the reason it is there.

| The person gives | The list holds |
| --- | --- |
| Claim IDs | Those claims |
| A claim in words, with or without its tests | That [stated claim](#a-stated-claim) with its tests |
| A diff, commit, branch or pull request | Every claim the change affects: read [what a change affects](../reviewer-request/what-a-change-affects.md#claims-and-tests) |
| An area or theme | Every claim that affects it. Read each claim's sentence, not only its ID or file, with the glossary terms, visible-outcomes rows, definitions and limits it rests on. A claim also belongs when the code or a test of the area could break it |
| The whole suite, or nothing | Every claim |

Leave out retired claims. Then add the **loose tests**: those that cite no claim, or cite an ID that is unknown or
retired. For a diff, add each such test the same reference gives, and each test that cites a whole contract when it
gives those. For an area, add those that exercise it, and for the whole suite, all of them. A list of claims has none.

Then show the list, or stop, as [The list](assessment-rules.md#the-list) says. A diff that takes out the
line that says the tests have moved over is a finding even when the list is empty: report it, since only the person
decides that.

### A stated claim

Quote the person's own sentence as a [stated claim](../reviewer-request/stated-claims.md), one entry for each claim,
with their words or the place they point to as its `source`. When they name no test, search the tests for those that
could protect it, and show them in the list with the reason for each. When you find none, show the claim with no test,
start no agent for it, and report it under Tests of implementation rules as protected by nothing. A stated claim may
come with anything else in the table. A test it names is no loose test.

## 2. Fix the commits

As [The commits](assessment-rules.md#the-commits) says. The uncommitted changes to ask about are those to the spec, the
requirements where criteria are the claims, the glossary, the tests, the accepted gaps and the product code.

## 3. Split into parts

Six or fewer claims, stated ones included, are one part, with every loose test. More are split by claim into parts of at
most six. Keep together claims that the same test cites, and put a loose test in the part whose claims speak of the same
things, or in any part when none does.

## 4. Run the agents

For each part, start `requirements:test-reviewer` and `requirements:claim-breaker` as
[running-reviewers](../reviewer-request/running-reviewers.md) says, with only these fields different from the defaults:

- `base`, `head` and `files`: from step 2.
- `task`: `none`.
- `subject`: the part's claim IDs, its loose tests and the tests its stated claims name. The claim breaker takes only
  the claim IDs from it.
- `stated-claims`: the part's stated claims, the same for both.

Start the parts and pass on problems as [Running the agents](assessment-rules.md#running-the-agents)
says:

- Send each claim to the claim breaker in one part only. It chooses between a planted bug and a cheat itself, by
  [whether the claim's code is built](../../agents/claim-breaker.md#cheat-or-planted-bug). A part with neither a
  claim nor a stated claim needs no claim breaker.
- A [successful cheat](../reviewer-request/running-reviewers.md#a-successful-cheat) goes to the same part's test reviewer.
  One that either agent calls not [likely](../claim-coverage/SKILL.md#likely-mistakes) goes under Reported-only gaps.
- The problems to collect are claim problems, requirement problems, missing claims, spec gaps and unclear stated claims,
  from either agent. The reviewers to wait for are the test reviewers.

## 5. Report

Follow [The report](assessment-rules.md#the-report). Merge a finding that both agents made, too. For a
planted bug, what the run showed wins over what the test reviewer read; for a cheat, step 4 decides.

```text
Assessed: <the full SHA of `head`, or "uncommitted changes on <base>">; for a diff, compared with <base>

Problems in claims: <the agent's text for each: the quoted words, the readings, what waits; requirement problems first, and missing claims, spec gaps and unclear stated claims last; or none>
Unprotected claims: <each claim, or part of one, that a likely mistake breaks unnoticed: that mistake, and the smallest protection; or none>
Tests that can't fail for their claim: <each test, the claim, and the break it passes: the bug planted, the likely cheat accepted, or what the test enforces instead; or none>
Wrong citations and values: <each unknown or retired ID, wrong pending mark, expected value copied from the code, test that refuses a correct product, test that cites a whole requirement in a repository that has moved over, accepted gap whose record is wrong or lacks who accepted it, and a diff that takes out the line that says the tests have moved over; or none>
Tests of implementation rules:
  - <each stated claim, quoted>: <protected by <test>: <bug caught | judged by reading> | not protected by <test>: <the bug planted, the likely cheat accepted, or what the test enforces instead> | protected by nothing | waits on a problem>
  - <each loose test that cites nothing>, only read: <the rule it enforces>; <implementation rule | may belong in the spec or, without one, is a possible requirement>
Tests that already fail: <each test that fails with nothing changed, unless its claim is pending; or none>
Advisory findings: <duplicate tests, tests with no reason and needless setup, each with what to delete and what still protects the claim; tests that cite a whole requirement in any other repository; each other advisory finding; or none>
Reported-only gaps: <one short line each: the claim, the mistake and why it is not likely, with both views when the agents differ; or none>
Questions for you: <the agents' other questions, as they wrote them; or none>

Claims:
  - <claim ID>, <its reason, unless the person listed it>: <protected by <test>: <bug caught | judged by reading> | pending, tests <checked | not written> | accepted gap | see above | waits on a problem>
Not done: <each limit an agent reported, each end-to-end test that waits for its planted bug, and each part or agent that did not finish; or none>
```

- **Caused by the change or already there:** say it of every finding.
- A [reported-only gap](../claim-coverage/SKILL.md#likely-mistakes) goes in its own list and in none of the lists above
  it.
- A stated claim goes under Tests of implementation rules and in no other list but Problems in claims and Reported-only
  gaps. A finding about its test's citation, title, comment or values goes in the list for that kind.
- A pending claim is never reported as protected. An accepted gap with a sound record is listed under Claims with its
  reason, and is no finding.
- **"No findings":** when every list above Claims is empty, apart from Reported-only gaps and lines under Tests of
  implementation rules that report no gap. Then give the commit, those two lists and the claims.
- **Out of date:** after a change to a claim, a term or row it rests on, a test or the code.
- **Next step:** `formal-specs:write-spec` for a problem in a claim, or `write-requirement` where the claims are
  criteria, or a task that adds or fixes tests. Leaving a claim unprotected is an [accepted
  gap](../claim-coverage/SKILL.md#accepted-gaps), which the person decides one claim at a time.
