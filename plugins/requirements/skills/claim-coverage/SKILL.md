---
name: claim-coverage
description: Use when planning, writing or reviewing the tests, types or other permanent checks that protect a claim - a spec claim, or an acceptance criterion where the repository keeps requirements and no spec - or when asked whether a claim is covered, whether it needs an end-to-end test or whether it may go unprotected. For a report on the tests of several claims, a diff, an area or a whole suite use assess-tests; for judging any single test use review-evidence; for evidence outside the automated tests use acceptance-evidence. Where a spec is kept, formal-specs:spec-tests adds to this skill.
---

# Protecting claims

These rules say what a claim needs from the tests, where to protect it and when it counts as covered. Work that no
claim speaks of, such as CI tooling, follows the `pathable-engineering:plan-verification` skill alone.

**The repository wins.** The `## Tests` section of the planning file (`.agents/planning.md`) says where tests live,
how each kind of test cites a claim, how a pending claim is marked and where accepted gaps are recorded. Without it,
follow the tests already there.

## What a claim is

A **claim** is the sentence a test protects. The planning file and the default branch say which sentences those are:

| The repository | A claim is | Its ID |
| --- | --- | --- |
| **Keeps a spec:** a spec with a claim map is on the default branch, in the root that `## Specs` names | A spec claim, and never an acceptance criterion | The claim ID in the claim map |
| Keeps requirements and no spec | An acceptance criterion of a requirement under the [requirement roots](../requirement-writing/classifications.md#the-requirement-roots) | The [criterion's written-out ID](../requirement-writing/ids-and-lifecycle.md#criterion-ids) |
| Keeps neither | Nothing, and this skill does not apply | |

- **Where the repository keeps a spec,** load the `formal-specs:spec-tests` skill as well. It says what a spec adds, and
  its `moving-citations.md` reference how a test moves from a requirement to claims.
- **Where it keeps none,** "the spec" in these rules, in the skills for one tool and in the agents that check tests
  means the requirements: the criteria, and what they rest on, which is the definitions and limits in the Description or
  a limits section, the glossary and the requirements they depend on. Merging the requirement accepts its criteria.

## Covered

A claim is **covered** when something permanent would fail for every [likely mistake](#likely-mistakes) in it.

- **Permanent** means committed and run on later changes: a test, a type the build checks, or a stored constraint with
  a test that a violation is rejected. A check that ran once does not count. Neither does a check of the spec's own
  models, which shows that the design holds, not that the code follows it.
- **Judge each part.** A part is anything in the claim that the code could break while the rest still holds. "A refund
  is never negative and never exceeds the payment" has two. The claim is covered when every part is.
- **Many to many.** Several tests may cover one claim together, and one test may protect several claims.
- **Pending.** A claim is pending while the code that would keep it is not built: its tests wait for that code, or are
  not written yet. Report it as pending, never as covered, and say whether its tests exist. A waiting test is committed
  only in a form that records an expected failure and still runs, never as a skipped test. Where the tool has none, the
  tests land with the code. The change that adds a claim marks it when its code is not built, and the change that
  builds the code removes the mark. Marking a claim pending when its code exists, or leaving the mark on, is adding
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

A cheat that passes a claim's tests is judged by two agents, `requirements:claim-breaker` and
`requirements:test-reviewer`, neither of which sees the other's view. It counts as likely only when both call it likely.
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
- **Every durable test has a reason:** a claim, or a rule of its own with a consumer who depends on it. A requirement
  that a test [still cites as a whole](#a-test-that-cites-a-whole-requirement) is a reason too, except where
  `formal-specs:spec-tests` says that the tests have moved over. A test with none of these is a finding.

## Claim or implementation rule

Ask of each rule that a test or the code relies on and that no claim states: **if this were rewritten in another stack,
would the new version have to keep this rule?**

- **Yes:** it may be a **missing claim**, which goes to the person. "Missing claims" in
  `pathable-engineering:role-common` says when it is one, and how to report it. Without a spec, it goes to them as a
  possible requirement.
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
example. When the spec does not give a value the test needs, report that to whoever started you, and never take it from
the code. Paths, page text and selectors are how a test reaches an outcome, and come from the product.

## Choose the protection

For each part, describe the [likely mistakes](#likely-mistakes) in it, then use the smallest thing that would fail for
them. The mistake picks the row, not the shape a claim map gives the claim:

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

Tests may require the code to take time and messages as inputs instead of reading or sending them itself.

## Citations

- **Cite the claim where it is enforced,** in the form that place allows, such as a tag, the test's name, or a comment
  beside a type or a constraint. Follow the form the repository's `## Tests` section gives for that kind of test. For
  a type, both the type and its type test cite the claim.
- **A test cites only the claims it would fail for.** Passing through a claim's behaviour on the way to something else
  is no reason to cite it, in an end-to-end test above all. A citation on a test that could not fail for that claim is
  a finding.
- A citation alone never shows that a claim is covered. The test's assertions do. The `requirements:claim-breaker`
  agent shows by running code whether they can fail for the claim, before the code exists or after, and the
  `requirements:test-reviewer` agent judges by reading whether each test enforces the claim it cites.

### Automated tests cite claims

An **automated test** is a committed check that runs or type-checks the product's code as part of a test suite or the
build. End-to-end tests and behaviour scenarios are automated tests. It cites the claims it protects, never a
requirement as a whole. Everything else is evidence outside them, such as a manual accessibility review, a recovery
drill, a look at production telemetry, a policy check of a configuration or a check of a deployed environment. It cites
the requirement, as `requirements:acceptance-evidence` says.

A test with no claim behind it, such as one of a module's own contract with a named consumer, cites nothing. Ask [the
question above](#claim-or-implementation-rule) before you leave a test without a claim.

### A test that cites a whole requirement

A test that cites a requirement's ID, and not a claim, is one still to be moved. Where the repository keeps a spec, a
criterion's ID counts as its requirement's, and `formal-specs:spec-tests` says how it moves and when such a citation
fails. Where it keeps none, the citation is reported and does not fail. To move the test, cite each criterion of that
requirement that it would fail for in place of the requirement, and change no assertion. An assertion that no criterion
states goes through [the question above](#claim-or-implementation-rule).

## Accepted gaps

An **accepted gap** is a claim, or a part of one, that the person agreed to leave open to a
[likely mistake](#likely-mistakes).

- **Only the person accepts one,** one claim at a time and with a reason. Ask about each claim as its own question,
  saying what could break unnoticed. A yes to a batch, an approved plan or an approved merge accepts none.
- **Never add or widen one without that answer.** Doing so is treated like skipping a test. Until the person answers,
  report the claim as not covered, in the pull request too.
- **Record it beside the tests,** where the `## Tests` section says, never in the spec: the claim ID, the part left
  unprotected, the reason, and who accepted it. When the section names no place, ask the person where.
- **An acceptance criterion that no automated test can show,** such as one that only a person can judge, is a gap too
  when it is a claim. Its record also says how the criterion is checked instead, such as by a manual review.
- Remove the record in the change that covers the claim or retires it.

## The static check

[static-check.md](static-check.md) defines what a repository's static check of its claims and citations reports. Read
it when writing that check, or when finding the same things by searching because the repository has none.
