---
name: review-evidence
description: Use when writing, changing, deleting or reviewing a test, property, BDD scenario or other verification evidence, or when judging whether a pull request's evidence supports what it claims.
---

# Review evidence

A check is worth having only when it would fail for a meaningful violation of a part of the product's definition, and
it is presented as what it is. Use these questions on your own tests as you write them and on anyone else's when you
review. For the reasoning behind them, use the `verification-principles` skill.

**The repository wins.** If the repository has its own test-review checklist, evidence channels, traceability convention
(claim or requirement IDs in test names, scenario tags) or claim format, apply it too and use its terms. These questions
add to it; they do not replace it.

Each question below should end in either "fine" or a finding. Report findings with the check, the question it fails,
and the concrete reason (for example, the broken implementation it would still pass).

## Every check

- **Traced.** Which requirement part, acceptance criterion or claim does it support? An automated test
  cites the [accepted claims](../plan-verification/SKILL.md#accepted-claims) it protects: claims of the spec or, where
  the repository keeps none, acceptance criteria of its requirements. It never cites a requirement as a whole. A test of
  a module's own contract cites nothing. No test carries an ID that only an issue or pull request defines ([step
  1](../plan-verification/SKILL.md#steps)). A test that cites a whole requirement is reported, and is a finding that
  fails once the planning file says the tests have moved over to the spec. Evidence outside the automated tests cites
  the requirement: the ID records which requirement it serves and does not establish the whole requirement. A check that
  cites an accepted claim's ID must fail for that claim's violation, not only mention the ID or pass through the
  behaviour. The `requirements:claim-coverage` skill says when a claim is covered and what a test cites.
- **Rewrite test.** Would it stay valid, unchanged, if the code were rewritten from scratch to the same requirements?
  If not, it is implementation evidence. That is fine for a module's contract; it is a finding when it is presented
  as proof the product works.
- **Independent expectation.** Did the expected value come from the spec, the requirement or another source independent
  of the code, or was it copied from what the code produced (a pasted output, a regenerated snapshot)? A copied
  expectation encodes whatever the code does, bugs included.
- **Can it fail?** Describe a broken product it would still pass. If that is easy, it is vacuous. Has it been seen to
  fail at least once against a deliberate, realistic break?
- **Intent, not structure.** Does it assert the outcome the requirement names, through the interface the consumer
  uses (accessible roles and names, HTTP responses, the published artifact), rather than private helpers, DOM
  ancestry or which internal API was called?
- **Library left to the library.** Does a durable test of code that only configures a third-party library check what the
  code gives the library? One that checks what the library then does, such as sending through it to a stand-in server,
  is a finding: that check runs once. An end-to-end test of an accepted claim about how an outside system really behaves
  is not one ([step 3](../plan-verification/SKILL.md#steps) of `plan-verification`).
- **Gaps are closed once.** When a check could not fail for some break, the fix depends on the claim. For a durable
  claim, which every accepted claim is, strengthen the durable check. Otherwise, show the break once (a mutation run or
  a one-off case, recorded in the pull request); do not add a durable test just to close the gap.
- **Right boundary.** Does it observe at the boundary responsible for the claim, through a channel that can see the
  fact? Does it duplicate an observation another layer already makes, without a distinct reason?
- **Seam named.** Does it observe or set up through a test seam? Evidence that does so without naming the seam as a
  limit is a finding, as rule 5 of [test-seams.md](../plan-verification/test-seams.md) says.
- **Stable.** Could it fail intermittently? A flaky conformance check is a defect to fix, not noise to retry past.
- **Worth keeping.** Does a new durable check protect an accepted claim, or a claim some named consumer depends on
  continuing, that no existing check already shows? If not, it is scaffolding: a finding, fixed by running it once,
  recording the result in the pull request and not committing it. A new check that could only fail together with an
  existing one protects nothing new, even when it cites an accepted claim: name both in the finding. Tooling used only
  as part of CI infrastructure gets no durable tests at all.

## Changes to existing evidence

- A deleted, skipped, loosened or narrowed check, or an excluded generated input, is either a change to the
  definition that a person approved, referenced as such, or a suppression. Name which. A test added and removed
  inside the same change was never part of the definition, so removing it is neither.
- Look for these signs in the diff, before reading the rest of the change: a deleted test file or fewer cases in a
  changed one; a new `skip`, `only`, `todo` or equivalent tag; fewer assertions in a changed test; a matcher loosened
  (an exact value replaced by "is defined" or "any"); a snapshot or fixture updated in the same change as the code it
  checks; a branch in product code on a test-only value. Each is a finding until the change to the definition is shown
  to be approved. A snapshot or fixture regenerated to match output the task's confirmed claims predict is not a
  change to the definition: it needs only to be recorded as a decision.
- An accepted gap in an accepted claim's protection, added or widened without the person's own answer for that claim, is
  a suppression, like a skipped test.
- When tests are consolidated, the surviving evidence for each claim should be named.
- Durable tests should not assert logs, spans, metrics or telemetry payloads. Telemetry is observed by people and
  verification agents.

## Properties and generated inputs

- The rule is named and stated without restating the implementation.
- The input domain is explicit and reaches the meaningful boundaries.
- The expected answer is independent: not derived by copying the code under test, and a model does not delegate its
  decisions to the system under test.
- A plausible broken implementation would fail it. "Does not throw" is only useful when totality is the contract.
- Valid inputs are generated directly, not mostly filtered out, and someone has looked at the distribution of
  generated cases: the interesting branches are reached, not only trivial inputs.
- A failure can be replayed.
- Where several examples check one rule over a broad input space, ask whether a property should replace or join
  them; the `property-testing` skill says when one fits.

## Design models

- A model's result is presented as evidence about the design, not the code, with its method (simulation, exhaustive
  check, bounded check, proof), its constants or step bound and what the model leaves out.
- Every outcome the model's properties depend on is shown to be reachable, and a planted design bug has been seen to
  break a property. Otherwise a pass may be vacuous. The `design-models` skill says what each method proves.

## A pull request's evidence as a whole

- Does it overstate? Separate planned from executed, partial from full, substitute from observed, and installed
  monitoring from evidence that the monitoring works.
- Does every claim the change makes have evidence, and every gap a mention?
- Is anything presented as conformance that is really implementation evidence, without a person's recorded decision to
  accept it as a substitute? A check presented only as protecting an accepted claim needs no such decision.
- The number of tests, or coverage, is never the argument.
- Does each new durable test name the accepted claim it protects or its consumer, and is the one-off evidence recorded
  with its result?
