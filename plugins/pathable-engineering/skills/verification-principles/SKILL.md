---
name: verification-principles
description: Use when proposing or reviewing a change to how a project verifies itself (a new test layer, tool, gate, evidence channel or verification rule), or when asked why a verification rule exists.
---

# Verification principles

This is the reasoning behind PathAble's verification practice: what we are trying to know, and what makes evidence
worth having. The `plan-verification` and `review-evidence` skills apply it at the moment of work. A repository's own
verification guide says how that repository applies it: its evidence channels, claim format, risk tiers and
commands. Where a repository's guide differs from this one, follow the repository and raise the difference with a
person as a gap to close or a decision to record.

## The goal

A person defines the product. Agents produce the software. The person's confidence in a release comes from evidence
that the release matches the product's definition, not from reading its code.

That evidence has two jobs:

- **Before release:** detect, as early and as cheaply as possible, a release that does not fit the definition.
- **At runtime:** act as the failsafe, detecting a deviation that got past everything before release.

Auditors need the same evidence, presented as a record: each part of the definition, how it was checked, against
which revision, and with what result.

## The definition is made of discrete, verifiable parts

The definition of the product is its accepted requirements, those that operators rely on included. Each is made of
discrete parts, such as acceptance criteria. Each part must be something we can verify. A part that cannot be checked is
a hole in the definition, even when the prose is clear, because nothing would tell us that a release violated it. The
requirement stays the unit of traceability: conformance evidence leads to its ID, and its stated claims say which parts
it supports. How evidence leads there depends on the repository:

- **Where the repository keeps an accepted spec,** an automated test of what the product promises, end-to-end tests
  included, supports a claim of the spec, and the claim serves a requirement. The test cites the claim only, and the
  claim names what it serves.
- **Evidence outside the automated tests,** such as a manual accessibility review, cites the requirement itself, in
  every repository.
- **Where there is no spec,** an automated test cites the acceptance criterion it protects, whose ID holds the
  requirement's.

Each part has a boundary where it holds, and through that an interface used to observe it:

| Who depends on it  | Interface that expresses their intent                                   |
| ------------------ | ----------------------------------------------------------------------- |
| A user             | What they can perceive and operate: accessible roles, names, and states |
| An API client      | The requests, statuses, headers, and bodies the contract names          |
| A package consumer | The published artifact: its exports, files, and documented behaviour   |
| An operator        | The telemetry facts that show what the requirements promise operators   |

These interfaces are deliberate. Accessible roles and names are the formal statement of what a user can interact
with. That is what a requirement is about, so a check written against them survives any implementation that still
meets the requirement.

## Two kinds of evidence

Every check answers one of two questions. Knowing which keeps it meaningful and keeps its ownership clear.

|                          | Conformance evidence                              | Implementation evidence                                         |
| ------------------------ | ------------------------------------------------- | --------------------------------------------------------------- |
| Question                 | Does this release match the product's definition? | Does this module keep its contract? Where exactly did it break? |
| Owned by                 | The requirement it checks or leads to             | The module whose contract it protects                           |
| Observes                 | The product boundary, through the interface above | A module's public interface                                     |
| Lives as long as         | The requirement                                   | The module's contract. It changes or goes with the module.      |
| Establishes the product? | Yes                                               | No, unless a person explicitly accepts it as a substitute       |

Implementation evidence is real evidence of its own claims. Module-contract and integration tests make a conformance
failure quick to locate and make refactoring safe. What they establish is that a module keeps its contract, not that
the release fits the definition. A module contract can be correct while the product built from it is wrong.

To tell the two apart, ask: **if the implementation were rewritten from scratch to the same requirements, would this
check still be valid without change?** If not, it is implementation evidence, whatever its execution boundary. An
end-to-end test that asserts the DOM structure its author just wrote is implementation detail presented as
conformance evidence. It gives no confidence about the product and breaks on every honest refactor.

Some behaviour cannot be reached at the product boundary at reasonable cost. Implementation evidence may then stand in
for conformance evidence, but only by a person's explicit decision, recorded where the evidence is presented, so the
record never overstates what was observed. An [accepted claim](../plan-verification/SKILL.md#accepted-claims), in a spec
or in the requirements of a repository without one, needs no such decision: any check that would fail for it shows the
claim, though not the whole requirement behind it.

## What makes a check worth trusting

A check adds confidence only when all of these hold:

- **It observes intent.** It uses the interface the requirement is about and asserts the outcome the requirement
  names, not the structure that happens to produce it.
- **It is tied to a part of the definition.** We can say which part it checks, and a part with no check is visible
  as a gap.
- **It has been seen to fail.** A check that cannot fail when the behaviour is broken is worse than none, because it
  reports confidence that does not exist. Demonstrate at least once that a deliberate, realistic break makes it fail.
  Describing a broken product the check would still pass is the quickest way to find a vacuous one.
- **It is stable.** A check that fails intermittently teaches people and agents to ignore red. A flaky conformance
  check is a defect to fix promptly, not noise to retry past.

The number of checks is not a measure of confidence. One check that meets all four is worth more than many that do
not. Coverage can point to unexplored code; it cannot say whether the assertions protect anything.

## Durable checks and one-off evidence

Evidence has two lifetimes. A **durable check** stays in the repository and gates every later change. It encodes a claim
that future implementations must keep, so it belongs there only when an identifiable consumer depends on that claim
continuing, or it is an accepted claim, and no existing check already shows it. **One-off evidence** shows
that this change did what it set out to do: a comparison of old and new output, a mutation run, a characterization test,
a scratch script. It runs once, its result goes in the pull request, and it is not committed.

Writing a test is now cheap. Maintaining it, reading it and being constrained by it are not. A durable suite is the
set of things the product has decided to remember, not every test anyone wrote. So:

- Decide the lifetime of each piece of evidence when it is planned, not when it is already written.
- An accepted claim gets durable protection. Accepting it decided that later implementations must keep it, and code is
  trusted against the definition only as far as something would fail when a claim breaks.
- Default to one-off for everything else. A durable check then needs a named consumer and the claim it protects.
- Tooling used only as part of CI infrastructure (check scripts, CI helpers, generators a check runs) gets no
  durable tests. Its consumer is the check that runs it, and a break shows up as
  that check failing or as a wrong result someone reads. Verify a change to it with one-off evidence.
- Deleting a check that was never a claim (scaffolding, or a test added and removed inside one change) is not a
  suppression. Deleting a durable check is a change to the definition, as below.

## Runtime: the failsafe

Some deviations only appear in production: real traffic, real timing, real configuration. Telemetry is how the
definition is checked there. That needs telemetry that speaks in the definition's terms: "a session expired" or "a
cross-tenant request was denied", not only request spans and runtime metrics.

For every part of the definition, the verification plan of the change that builds it says whether it has a runtime
signal, or is not observable at runtime and why. Many parts will not be observable. Deciding that deliberately is what
matters. Runtime signals follow the same data-safety rules as all telemetry; a fact that cannot be emitted safely is
verified another way. Telemetry is observed, by people and verification agents, not asserted in durable tests.

## The release is the unit of conformance

Evidence gathered on a change shows that the change did what it set out to do. The person accepting a release needs
every part of the definition checked against one exact revision, because a regression in one part, caused by a
change aimed at another, is only caught by checking the whole definition.

Conformance evidence therefore accumulates on the definition, not on changes. A release record is best generated by a
tool from the evidence itself: each requirement, the accepted claims that serve it or are its criteria, its checks and
what they support, their results at the release revision, accepted substitutes, runtime signals, and gaps. It is never
maintained by hand inside the requirements.

## The definition changes over time

What the product promises at a revision is its accepted requirements minus what has not been built yet. A new
requirement lands in steps, and its checks move with it: written early from the requirement or the claims that serve it
and pending, gating for the parts that are built, gating on every change once implemented, and retired in the same
change that brings in what replaces them.

**The promise only grows.** A check that stops gating, or gets weaker, is one of two things: a change to the
definition that a person approved, referenced as such, or a suppression. A pending check that starts passing before
anyone expected it to is a signal: either the part is built and the check should gate, or the check cannot fail.

Between steps, users could see behaviour that belongs to neither the old definition nor the new one. In order of
preference: keep unfinished behaviour out of users' reach; order the steps so each leaves a coherent product (add the
new beside the old, move to it, remove the old); and only when neither is practical, declare a transitional
expectation that is checked, labelled, and names the step that removes it.

## Verifying a change

Checking the whole definition on every change takes too long. A change is verified against what it could affect: no
promised part it puts at risk regresses, the parts it claims to deliver now hold and start gating, and the promise
only grows.

Deciding what a change puts at risk is itself a claim, and it can be wrong. A regression usually lands in the part the
author did not think about. So:

- Decide what is at risk from the change itself, in a way anyone can repeat. An author's statement may add parts to
  check, but never removes any.
- A change to something everything depends on puts everything at risk.
- Check a small set of the most consequential parts on every change, whatever the selection says.
- Check the whole definition regularly, and always on a release. When that full check finds a regression the
  selection missed, fix the selection as well as the code.

Faster checks are better than cleverer selection. Making checks faster adds no new way to be wrong; selecting fewer
of them does.

## Choose techniques for fit, not preference

- Generated inputs (property-based tests) keep the author's assumptions from choosing the cases. They are worth most
  where the input space is broad and the rule can be stated without restating the implementation. That includes
  effectful code tested through its public interface, not only pure logic.
- Generators are code to maintain. When they cost more than the behaviour they check, examples are better evidence.
  Examples also communicate named decisions that properties hide.
- Generated sequences of operations, checked against a simple model, suit any component with a stateful contract.
  Comparison with a model is among the most effective ways to find wrong answers, so plan it when the contract is
  stateful rather than waiting for examples to miss a defect.
- Design models checked across every interleaving suit protocols whose risk is in the design itself, such as
  concurrent actors, retries or distributed state. They are the heaviest technique: reach for them when that risk is
  real, not in advance. A checked model is evidence about the design, within its bounds, not about the code; the
  `design-models` skill covers when one pays and what a pass proves.

A technique the team likes is not a reason to use it. Adding a tool or layer must answer a current need.

## Machines do the mechanical work, judgment stays independent

Running checks is mechanical and belongs in deterministic tools such as CI, which cannot skip a step, misread a
result, or be persuaded. Judging whether evidence means anything takes judgment and belongs to people and review
agents. Judgment is worth most when it is independent of the author: a fresh context, ideally a different model, and
a brief the author did not write. An author's own review speeds work up but does not count as evidence.

Anything that gates a change should be deterministic, finish in reasonable time, need only reproducible setup, and
need no judgment to read. Work that needs judgment or exploration runs in agent sessions, and its result counts as
evidence only when recorded with its revision, environment, actions, and limits. Over time, gating work that can be
made deterministic should move out of sessions into automatic runs.

## Overhead is a cost

Every check and layer costs something to build, run, maintain, and read. Each should earn its place by catching a
class of defect nothing else catches at lower cost. Be able to say which layer owns which kind of defect: a wrong
rule, a rule broken in some interleaving, code that does not follow the design, an integration failure, a deviation
in production. When a defect escapes, ask which layer owned it and fix that layer, rather than adding a new one.

## Questions for a change to how we verify

Use these for a proposal about the verification system: a new layer, tool, channel, gate, or rule. For a single test,
use the `review-evidence` skill.

- Which parts of the product's definition does it help verify, and through which interface?
- Does it produce conformance or implementation evidence, and is it presented as what it is?
- Which kind of defect does it own that nothing cheaper already catches?
- Does it run in a deterministic tool, or does it depend on someone remembering?
- For a change, how does it decide what is at risk, and how would we learn that the decision was wrong?
- Does it work before release, at runtime, or both?
- What does it cost to build, run, maintain, and read?
