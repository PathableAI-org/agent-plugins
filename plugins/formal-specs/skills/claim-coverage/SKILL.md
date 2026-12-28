---
name: claim-coverage
description: Use when planning, writing or reviewing the tests, types or other permanent checks that protect a spec claim, when moving a test from a requirement ID to claims, or when asked whether a claim is covered, whether it needs an end-to-end test or whether it may go unprotected. For a report on the tests of several claims, a diff, an area or a whole suite use assess-tests; for judging any single test use review-evidence; for evidence outside the automated tests, or in a repository without a spec, use acceptance-evidence.
---

# Protecting a spec's claims

These rules say what a claim in an accepted spec needs from the tests, where to protect it and when it counts as
covered. They apply only to claims in a repository that keeps a spec. Work outside the spec, such as CI tooling, and
repositories without one follow the `pathable-engineering:plan-verification` skill alone.

**The repository wins.** The `## Tests` section of the planning file (`.agents/planning.md`) says where tests live,
how each kind of test cites a claim, how a pending claim is marked, where accepted gaps are recorded and whether the
tests have [moved over](#automated-tests-cite-only-the-spec). Without it, follow the tests already there.

## Covered

A claim is **covered** when something permanent would fail for every [likely mistake](#likely-mistakes) in it.

- **Permanent** means committed and run on later changes: a test, a type the build checks, or a stored constraint with
  a test that a violation is rejected. A check that ran once does not count. Neither does a check of the spec's own
  models, which shows that the design holds, not that the code follows it.
- **Judge each part.** A part is anything in the claim that the code could break while the rest still holds. "A refund
  is never negative and never exceeds the payment" has two. The claim is covered when every part is.
  Each row of the spec's [visible-outcomes table](../spec-writing/visible-outcomes.md) is a part of the claims it names.
- **Many to many.** Several tests may cover one claim together, and one test may protect several claims.
- **Pending.** A claim is pending while the code that would keep it is not built: its tests wait for that code, or are
  not written yet. Report it as pending, never as covered, and say whether its tests exist. A waiting test is committed
  only in a form that records an expected failure and still runs, never as a skipped test. Where the tool has none, the
  tests land with the code. The change that adds a claim to the spec marks it when its code is not built, and the change
  that builds the code removes the mark. Marking a claim pending when its code exists, or leaving the mark on, is adding
  an [accepted gap](#accepted-gaps).

### Likely mistakes

A mistake that breaks a claim is **likely** when both hold:

1. A developer trying to keep the claim could plausibly write that code.
2. The case that breaks the claim could come up in ordinary use. When the claim refuses access to someone, ordinary use
   includes what a person would try on purpose to get around it.

| Mistake | Result |
| --- | --- |
| A slot that overlaps a booking from its middle is allowed | Likely |
| Room names are matched by how they start, so "Room 1" also matches "Room 10" | Likely |
| Recursive code runs out of stack at 10,000 bookings | Not likely |
| A no-break space is treated as a space in a room name | Not likely, but it may be in a claim that refuses access |

A gap that only a mistake that is not likely gets through is a **reported-only gap**. The claim is still covered. The
gap is reported, is not an [accepted gap](#accepted-gaps) and needs no answer from the person. A gap that a likely
mistake gets through needs that answer when it is to stay, whatever severity a review gives it.

A cheat that passes a claim's tests is judged by two agents, `formal-specs:claim-breaker` and
`formal-specs:test-reviewer`, neither of which sees the other's view. It counts as likely only when both call it likely.
When they differ, the gap is a reported-only gap, and the report gives both views. In a repository that runs only the
claim breaker, that agent's view stands.

### Broad words

Words such as "any length" or "character for character" are covered by varied generated inputs. They need no test of
their own and are no question for the person. When a size matters, the spec gives the number, and that number gets a
test.

## Durable by default

Accepting a claim settles that its protection is durable. Plan it as durable, and do not ask the person whether to
keep it.

- **A new test protects something no existing test does.** Search the existing tests for the claim ID and for the
  behaviour before you add one. When an existing test nearly protects the part, strengthen that test.
- **Tests that could only fail together are a finding.** Say which one could be deleted and what still protects the
  claim. Tests at two levels are not duplicates when a likely mistake would fail one and pass the other.
- **Every durable test has a reason:** a spec claim, or a claim of its own with a consumer who depends on it. Until the
  repository has [moved over](#automated-tests-cite-only-the-spec), a requirement or operations expectation the test
  cites is a reason too. A test with none of these is a finding.

## Spec claim or implementation rule

Ask of each rule that a test or the code relies on and that no claim states: **if this were rewritten in another stack,
would the new version have to keep this rule?**

- **Yes:** it belongs in the spec. Where a requirement or operations expectation promises it, report the
  [spec gap](moving-citations.md#spec-gaps). Otherwise it may be a **missing claim**: "Missing claims" in
  `pathable-engineering:role-common` says when it is one, and how to report it. In an area that no spec covers, a rule
  that nothing promises is no missing claim, and there is nothing to report.
- **No:** it is an **implementation rule**, which only this implementation has.

"Data goes to paths under the address the operator set" is a yes. "Each client object is given this URL" is a no. The
question is about the rule, not about where the test looks: a test that checks the URL given to a client may protect the
first rule, and then cites its claim.

A test of an implementation rule:

- cites no ID. Implementation rules have no ID format and no list;
- has a title that states the rule in plain words;
- has a comment beside it that says who depends on the rule, when that is not obvious.

Whoever starts the agents that review such a test gives them its rule as a
[stated claim](../reviewer-request/stated-claims.md).

An implementation rule that nobody depends on gets a check that runs once, and no committed test.

## Expected values

A test that cites a claim takes each expected value from the spec: a claim, the glossary, a table, a rule or a named
example. What an outsider sees for an outcome, such as a response code, comes from the [visible-outcomes
table](../spec-writing/visible-outcomes.md). When the spec does not give a value the test needs, report that to whoever
started you, and never take it from the code. The value of an assertion with an open [spec
gap](moving-citations.md#spec-gaps) comes from the requirement or operations expectation the test still cites. Paths,
page text and selectors are how a test reaches an outcome, and come from the product.

## Choose the protection

For each part, describe the [likely mistakes](#likely-mistakes) in it, then use the smallest thing that would fail for
them. The mistake picks the row, not the shape the claim map gives the claim:

| What could break | Protection |
| --- | --- |
| The order of steps, where the language's types can express it | A type that only the earlier step can produce, paired with a type test |
| The order of steps, where types can't enforce it | A test that tries the steps out of order and expects a refusal |
| Something that stays fixed for a whole run | A type with no way to change it, paired with a type test, or a test that tries the change and expects a refusal |
| A rule or calculation | A test of the module that holds it, over generated inputs when the claim covers a set of them |
| What stored data may hold | A constraint in the store, with a test that the store rejects a violation |
| Something that only appears when parts are combined, such as a correct rule that an operation never applies | A test across those modules |
| Two actors acting at once | A test that [forces the overlap](#concurrent-actors) |
| Something only the running system shows | An [end-to-end test](#when-an-end-to-end-test-is-needed) |

- **A type is paired with a type test** where the language has a way to write one: a check that fails when the type
  starts to accept what it must refuse. A type alone can be loosened and nothing fails, so where the language has no
  type test, add the test that tries the steps out of order.
- A test of a constraint or an overlap runs against the kind of store the product uses, since a stand-in may not enforce
  the same thing. That alone does not make it end-to-end.
- One claim may need more than one row. A claim about stored data that two actors could break needs the constraint's
  test and the forced overlap.
- [from-spec-to-code](../spec-writing/SKILL.md#independence-from-development) maps each spec element to the code that
  carries it.

### When an end-to-end test is needed

Ask: could this be wrong even if every part, tested alone, is right? If yes, ask whether a test across the modules
would fail for it. Use an end-to-end test when it would not, because the claim depends on the real system:

- an assumption about something the team did not write, such as an external service or a browser. For code that only
  configures a library, step 3 of `pathable-engineering:plan-verification` says what to test;
- separate processes or deployed parts that have to join up.

Not every claim needs end-to-end coverage. A calculation gains nothing from being run through the whole system. When
you choose an end-to-end test, name the break that nothing smaller would catch.

### Concurrent actors

A claim about actors acting at once needs a test that forces the overlap: it holds both actors at the point where each
could still succeed, lets them go on, and checks the outcome the claim names. Running two calls together and hoping
they collide does not force it, and replaying steps one at a time does not show that a step the design treats as one
instant is atomic in the code. Hold the actors without a test seam, such as with a lock in the store or a collaborator
the test supplies. A hook in shipped code for this is a test seam, and the `test-seams.md` reference of
`pathable-engineering:plan-verification` says when one may exist.

When a design model has many possible orders and the code can be driven one step at a time, also replaying sequences
generated from the model, comparing the state after each step, is recommended
(`pathable-engineering:property-testing`). It never replaces the forced overlap.

Tests may require the code to take time and messages as inputs instead of reading or sending them itself.

## Citations

- **Cite the claim where it is enforced,** in the form that place allows, such as a tag, the test's name, or a comment
  beside a type or a constraint. Follow the form the repository's `## Tests` section gives for that kind of test. For
  a type, both the type and its type test cite the claim.
- **A test cites only the claims it would fail for.** Passing through a claim's behaviour on the way to something else
  is no reason to cite it, in an end-to-end test above all. A citation on a test that could not fail for that claim is
  a finding.
- A citation alone never shows that a claim is covered. The test's assertions do. The `formal-specs:claim-breaker`
  agent shows by running code whether they can fail for the claim, before the code exists or after, and the
  `formal-specs:test-reviewer` agent judges by reading whether each test enforces the claim it cites.

### Automated tests cite only the spec

A repository **keeps a spec** once a spec with a claim map is on its default branch, in the root the planning file's
`## Specs` section names. In one, an automated test never cites a requirement or an operations expectation. It cites the
claims it protects, and a claim's `Serves` entry leads to what was promised.

- An **automated test** is a committed check that runs or type-checks the product's code as part of a test suite or the
  build. End-to-end tests and behaviour scenarios are automated tests. Everything else is evidence outside them, such as
  a manual accessibility review, a recovery drill, a look at production telemetry, a policy check of a configuration or
  a check of a deployed environment. It cites the requirement or operations expectation, as
  `formal-specs:acceptance-evidence` says.
- **A test with neither a claim nor a promise behind it,** such as one of a module's own contract with a named consumer,
  cites neither. Ask [the question above](#spec-claim-or-implementation-rule) before you leave a test without a claim.
- **A repository has moved over** when its `## Tests` section holds the line `Tests have moved over to the spec.`
  Without that line it has not. Until it has, a test that cites a requirement or an operations expectation is reported
  and does not fail. After that, it fails.
- **A new test cites the claims it protects,** whether or not the repository has moved over. When a requirement or
  operations expectation promises what the test would check and no claim states it, report the
  [spec gap](moving-citations.md#spec-gaps). Until the person answers, a test in a repository that has not moved over
  may cite that requirement or expectation, and one in a repository that has moved over waits.
- [moving-citations.md](moving-citations.md) says how to move a test that cites a requirement, and when a repository
  has moved over.

## Accepted gaps

An **accepted gap** is a claim, or a part of one, that the person agreed to leave open to a
[likely mistake](#likely-mistakes).

- **Only the person accepts one,** one claim at a time and with a reason. Ask about each claim as its own question,
  saying what could break unnoticed. A yes to a batch, an approved plan or an approved merge accepts none.
- **Never add or widen one without that answer.** Doing so is treated like skipping a test. Until the person answers,
  report the claim as not covered, in the pull request too.
- **Record it beside the tests,** where the `## Tests` section says, never in the spec: the claim ID, the part left
  unprotected, the reason, and who accepted it. When the section names no place, ask the person where.
- Remove the record in the change that covers the claim or retires it.

## The static check

[static-check.md](static-check.md) defines what a repository's static check of its claims and citations reports. Read
it when writing that check, or when finding the same things by searching because the repository has none.
