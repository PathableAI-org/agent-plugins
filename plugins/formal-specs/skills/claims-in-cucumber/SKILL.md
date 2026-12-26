---
name: claims-in-cucumber
description: Use when writing, changing or reviewing a Cucumber scenario or its step definitions, in any language, that protect a spec claim. claim-coverage decides whether the claim needs one; in a repository without a spec, where a scenario cites a requirement ID, use acceptance-evidence.
---

# Protecting a claim with Cucumber

[claim-coverage](../claim-coverage/SKILL.md) says when a claim is covered and
[when it needs an end-to-end test](../claim-coverage/SKILL.md#when-an-end-to-end-test-is-needed). This skill says how to
write one in Cucumber. The repository's own conventions win, starting with the `## Tests` section of
`.agents/planning.md`. Cucumber has an implementation for each language. Where this skill and the documentation of the
installed one differ, the documentation wins.

## Cite the claim

Put the claim ID in a tag on the line above the scenario:

```gherkin
@LOAN-3
Scenario: A member with an overdue book is refused another loan
  Given a member with an overdue book
  When the member asks to borrow another book
  Then the loan is refused because a book is overdue
```

- **Tags are inherited.** A tag on a `Feature`, `Rule` or `Scenario Outline` cites the claim for every scenario below
  it. Put the tag there only when every one of them would fail for the claim.
- **One group of rows:** when only some rows of a `Scenario Outline` would fail for a claim, put those rows in their own
  `Examples` block and tag that block.
- **No tag goes on a step or a `Background`.** An ID in a comment is not a citation, because no filter finds it.
- A scenario that [cites](../claim-coverage/SKILL.md#citations) more than one claim has one tag for each.
- `--tags "@LOAN-3"` runs the scenarios for one claim, where the implementation has a command line. A tag matches whole,
  so `@LOAN-3` does not match `@LOAN-30`. A filter that matches nothing may still exit with success: read the number of
  scenarios that ran.

## What it protects best

What only the real system shows: parts that have to join up, an outside service or a browser, and a workflow that
crosses them. A scenario costs a run of the whole system, so a rule or calculation goes in a test of its module.

- Each `Then` checks something that comes out of the system, such as a response, a page or a message, not a row in its
  database.
- Put the claim's outcome in the `Then` text. An assertion hidden in a `Given`, a `When` or a hook protects a claim that
  no reader of the scenario sees.

## Cover many inputs

Use a `Scenario Outline` with the few rows that each show a different outcome or a different path through the system.
Every row runs the whole scenario again. Cucumber does not generate inputs, so a claim about a set of inputs also needs
a module test over generated ones.

## See it fail

Plant the break in the application, not in the steps. Rebuild and restart what the scenario talks to, since an old copy
that is still running hides the break. Run the scenario and read which step failed. It counts when the `Then` step for
the claim fails on its assertion. Then take the break out and restart again.

These say nothing about the claim:

- **An undefined, pending or skipped step.** Its scenario did not reach the outcome. Whether that fails the run depends
  on the implementation and its strict setting.
- **A step that checks nothing.** A step passes unless its code raises an error, or returns a promise that rejects where
  the language has them. An assertion that is not awaited, or whose error is caught, passes.
- **A dry run,** which runs no step.
- **A retry.** With retries on, a scenario that fails and then passes is reported as passed.

## Before the code exists

Cucumber has no mark that says one scenario is expected to fail, so the scenario and its steps land with the code. Until
then, mark the claim as pending in the place the repository gives for a claim with no tests yet.

- A step that reports itself pending does not replace a mark. It stops the scenario before the outcome, and it goes on
  reporting pending after the code is right.
- A tag such as `@wip` that a filter leaves out is a skipped test.
- The Ruby implementation's `--wip` option expects a whole run to fail. It accepts an undefined step or an empty
  selection as that failure, so it does not show that a scenario still runs.
