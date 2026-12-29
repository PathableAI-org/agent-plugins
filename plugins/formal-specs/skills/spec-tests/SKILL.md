---
name: spec-tests
description: Use beside requirements:claim-coverage in a repository that keeps a spec, when planning, writing, reviewing or assessing the tests that protect the spec's claims, or when moving a test from a requirement ID to claims. Says only what a spec adds; claim-coverage holds every other rule about tests.
---

# Tests of a spec's claims

`requirements:claim-coverage` says when a claim is covered, how to protect it and how a test cites it. This skill adds
what holds only in a repository that keeps a spec, as "What a claim is" there defines one. When the repository keeps
none, stop reading.

## What a test cites

An automated test cites spec claims, never a requirement. A claim's `Serves` entry in the claim map leads to what was
promised, and evidence outside the automated tests cites the requirement itself.

**A new test cites the claims it protects,** whether or not the repository has [moved over](#moved-over). When a
requirement promises what the test would check and no claim states it, report the [spec
gap](moving-citations.md#spec-gaps). Until the person answers, a test in a repository that has not moved over may cite
that requirement, and one in a repository that has moved over waits.

## Moved over

A repository has **moved over** when the planning file's `## Tests` section holds the line `Tests have moved over to the
spec.` Without that line it has not. Until it has, a test that cites a requirement is reported and does not fail. After
that, it fails.

[moving-citations.md](moving-citations.md) says how to move a test that cites a requirement, and when to add the line.

A repository whose tests cite acceptance criteria stops treating them as claims when its first spec merges. Each of
those tests then counts as one that cites a requirement, and moves the same way. A person accepts a gap for one named
claim, so an accepted gap recorded for a criterion does not carry over by itself. Ask the person whether they accept it
for the claim that states the same part, or, when no claim does, what becomes of it.

## Visible outcomes

The spec's [visible-outcomes table](../spec-writing/visible-outcomes.md) says what an outsider sees for an outcome.

- **Covered.** Each row is a part of the claims it names, so a claim is covered only when its rows are.
- **Expected values.** What an outsider sees for an outcome, such as a response code, comes from the table. The value of
  an assertion with an open [spec gap](moving-citations.md#spec-gaps) comes from the requirement the test still cites.
- **Changes.** A change to a row is a change to each claim the row names.

## Rules that belong in the spec

"Claim or implementation rule" in `requirements:claim-coverage` asks whether a rewrite in another stack would have to
keep a rule that no claim states. When the answer is yes:

- where a requirement promises the rule, report the [spec gap](moving-citations.md#spec-gaps);
- in an area that no spec covers, a rule that nothing promises is no missing claim, and there is nothing to report;
- otherwise it is a missing claim, as that section says.

## From the models to the tests

- [from-spec-to-code.md](../spec-writing/from-spec-to-code.md) maps each spec element to the code that carries it.
- When a design model has many possible orders and the code can be driven one step at a time, also replaying sequences
  generated from the model, comparing the state after each step, is recommended
  (`pathable-engineering:property-testing`). It never replaces the test that forces two actors to overlap.
