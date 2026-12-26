---
name: assess-tests
description: Assess whether a repository's tests protect the claims of its spec, and report without changing anything. Use when a person asks which claims the tests protect, whether a suite can be trusted, what a diff or commit does to that, or which tests could go. Inside an orchestrate task the profile's reviewers do this; whether the spec states its requirements is assess-spec's, and planning, writing or fixing tests is claim-coverage's.
---

# Assess the tests of a spec

You run two agents and give the person one report. `formal-specs:test-reviewer` judges by reading, and
`formal-specs:claim-breaker` by running code that breaks a claim. Change no file in the repository, file no issue and
post nothing: the report is the whole result, and it is not stored.

Run this in the session the person talks to. A subagent may not be able to start the agents it needs.

Read `## Specs` and `## Tests` in the repository's planning file (`.agents/planning.md`) for the spec root, the glossary,
where tests live, how they cite a claim, the pending mark and the accepted gaps. Without a `## Tests` section, follow the
tests already there. Ask the person for the spec root when nothing gives it, and pass their answer as `locations`. When
the repository has no spec with a claim map, say so and stop.

"Tests" below includes types, type tests and stored constraints that cite a claim.

## 1. List the claims

Turn what the person gave into one list of claim IDs, each with its file and the reason it is there. When unsure of a
claim, include it and say why, since one left out is never judged.

| The person gives | The list holds |
| --- | --- |
| Claim IDs | Those claims |
| A diff, commit, branch or pull request | Every claim the change affects, from either side: apply each bullet under [Subject](../../agents/test-reviewer.md#subject) in the test reviewer |
| An area or theme | Every claim that affects it. Read each claim's sentence, not only its ID or file, with the glossary terms and visible-outcomes rows it rests on. A claim also belongs when the code or a test of the area could break it |
| The whole suite, or nothing | Every claim |

Leave out retired claims. Then add the **loose tests**: those that cite no claim, or cite an ID that is unknown or
retired. For a diff, add those it adds or changes, each one that cites a claim the diff retires or removes, and, when
the diff adds or takes out the line that says the tests have moved over, each one that cites a requirement or operations
expectation, even beside a claim. For an area, add those that exercise it, and for the whole suite, all of them. A list
of claims has none.

Show the person the list, with the reason for each claim and loose test, and go on. **An area stops here** instead: ask
whether to assess all of it, some of it or nothing. Start no agent before they answer.

When the list is empty, say so with where you looked, and stop. A diff that takes out the line that says the tests have
moved over is a finding even then: report it, since only the person decides that.

## 2. Fix the commits

Set `base`, `head` and `files` as [assess-spec](../assess-spec/SKILL.md#2-fix-the-commits) does. Here the uncommitted
changes to ask about are those to the spec, the glossary, the tests, the accepted gaps and the product code.

## 3. Split into parts

Six or fewer claims are one part, with every loose test. More are split by claim into parts of at most six. Keep
together claims that the same test cites, and put a loose test in the part whose claims speak of the same things, or in
any part when none does.

## 4. Run the agents

For each part, start `formal-specs:test-reviewer` and `formal-specs:claim-breaker` with the request below, as
[running-reviewers.md](../assess-spec/running-reviewers.md) says. Start every part's agents before you act on any reply.

```text
base: <from step 2>
head: <from step 2>
round: 1
previous: none
since: none
task: none
files: <only with `head: none`: the uncommitted files>
locations: <what the person gave for the planning file's gaps, or none>
subject: <the part's claim IDs, and for the test reviewer its loose tests, each as file and title>
```

- Send each claim to the claim breaker in one part only. It chooses between a planted bug and a cheat itself, by
  [whether the claim's code is built](../../agents/claim-breaker.md#cheat-or-planted-bug). A part with no claim needs no
  claim breaker.
- **A successful cheat goes to the test reviewer.** Once both have replied, resume the part's test reviewer with only a
  `cheats` field, [as the same round](../reviewer-request/SKILL.md#request). It holds the claim, the diff and the case
  of each cheat, and nothing of what the claim breaker concluded. Its verdict decides: a rejected cheat is no gap, and
  one it calls not [likely](../claim-coverage/SKILL.md#likely-mistakes) is a reported-only gap.
- **Problems in a claim go to the person before the report.** Collect them until every test reviewer has made its first
  reply, then pass each on as the agent wrote it, with no wording and no reading of your own. Do the same with a
  requirement problem, and with any problem a later reply brings. Go on with the assessment without waiting for an
  answer, and list what waits on one as waiting. After a requirement problem, start no other work until the person says
  to continue.

## 5. Report

One report for all parts, in the person's words rather than the agents' IDs. Merge a finding that two parts or both
agents made. For a planted bug, what the run showed wins over what the test reviewer read; for a cheat, the test
reviewer's verdict decides.

```text
Assessed: <the full SHA of `head`, or "uncommitted changes on <base>">; for a diff, compared with <base>

Problems in claims: <the agent's text for each: the quoted words, the readings, what waits; requirement problems first; or none>
Unprotected claims: <each claim, or part of one, that a likely mistake breaks unnoticed: that mistake, and the smallest protection; or none>
Tests that can't fail for their claim: <each test, the claim, and the break it passes: the bug planted, the likely cheat accepted, or what the test enforces instead; or none>
Wrong citations and values: <each unknown or retired ID, wrong pending mark, expected value copied from the code, test that refuses a correct product, test that cites a requirement in a repository that has moved over, accepted gap whose record is wrong or lacks who accepted it, and a diff that takes out the line that says the tests have moved over; or none>
Tests that already fail: <each test that fails with nothing changed, unless its claim is pending; or none>
Advisory findings: <duplicate tests, tests with no reason and needless setup, each with what to delete and what still protects the claim; tests that cite a requirement in a repository that has not moved over; each other advisory finding; or none>
Reported-only gaps: <in one short line each, a gap that only a mistake that is not likely gets through: the claim, the mistake and why it is not likely; or none>
Questions for you: <the agents' other questions, as they wrote them; or none>

Claims:
  - <claim ID>, <its reason, unless the person listed it>: <protected by <test>: <bug caught | judged by reading> | pending, tests <checked | not written> | accepted gap | see above | waits on a problem>
Not done: <each limit an agent reported, each end-to-end test that waits for its planted bug, and each part or agent that did not finish; or none>
```

- Sort by kind, not by the agents' severity. For a diff, say of each finding whether the change caused it or it was
  already there.
- A gap goes under Reported-only gaps or in one of the lists above it, never in both. A reported-only gap leaves its
  claim protected and needs no accepted gap.
- A pending claim is never reported as protected. An accepted gap with a sound record is listed under Claims with its
  reason, and is no finding.
- When every list above Claims is empty, apart from the reported-only gaps, open with "No findings", then give the
  commit, any reported-only gaps and the claims all the same.
- The report is out of date for whatever a later change to a claim, a term or row it rests on, a test or the code touches.
  Say so when the person asks about an earlier one.
- Offer the next step in one line, and take it only when the person asks: `write-spec` for a problem in a claim, or a
  task that adds or fixes tests. Leaving a claim unprotected is an
  [accepted gap](../claim-coverage/SKILL.md#accepted-gaps), which the person decides one claim at a time.
