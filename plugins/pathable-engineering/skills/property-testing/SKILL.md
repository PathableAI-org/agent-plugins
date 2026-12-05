---
name: property-testing
description: Use when writing or planning tests for code whose rule must hold across a broad input space or any sequence of operations (parsers, serializers, encoders, migrations, data structures, date, money or text calculations, a rewrite or optimisation with an old version to compare against, or a stateful component with a clear contract), or when a claim says "any", "every" or "in any order". Covers finding a property, generating inputs, and checking that generated tests mean something.
---

# Property testing

A property is a rule that must hold for every input in a stated domain. A property test generates inputs from that
domain, checks the rule against each, and reduces any failure to a minimal counterexample. An example test pins one
point; a property draws a boundary around every correct answer.

The tool does the mechanical part: generating, running and shrinking. The valuable part is yours: deciding what the
code must do in terms that do not depend on knowing each answer in advance. For where this fits among the other kinds
of evidence, use the `plan-verification` and `verification-principles` skills.

**The repository wins.** Use the property-testing library the repository already has, and its guide if it has one,
for setup, runners, naming and examples. This skill is the judgment that guide applies; it names no library. If the
repository has no library and a property is worth writing, propose adding one to the person rather than adding it
yourself.

## When to reach for it

Agents rarely think of property testing on their own, so check for these cues whenever you plan or write tests:

- A claim's conditions describe a set: "any valid date", "every tenant", "any order of events", "for all amounts".
  Examples only sample that set.
- The code converts between forms: encode and decode, parse and print, serialise, migrate, normalise.
- There is an independent answer to compare against: the old implementation of a rewrite or optimisation, a simpler
  slow version, a reference library, or a model.
- The input space is large or awkward: text and unicode, floats, dates and time zones, nested optional fields,
  collections with duplicates.
- The code keeps state behind a clear contract: a queue, cache, session, state machine, permission rule or API with
  create, update and delete.
- You are about to write a third example for the same function. Ask which rule those examples are instances of.

It is a poor fit when the only rule is "what the designer chose" (copy, layout, a particular message), when the code
is thin glue, when every property you can state restates the implementation, or when the system is too slow to run
many cases within the repository's test budget. Use examples there. Examples also stay the best way to record named
decisions and known regressions, so keep them beside properties.

## Find the property

Work from the claim: its consumer, what they rely on, and a meaningful violation. Then try the shapes in
[patterns.md](patterns.md), cheapest first:

1. **Does not crash:** valid input never throws, hangs or returns a server error. Useful only where totality is part
   of the contract.
2. **Invariant:** the output always satisfies a structural rule.
3. **Round trip:** an operation followed by its inverse returns an equivalent input.
4. **Postcondition:** one call's result relates correctly to its arguments.
5. **Metamorphic:** related inputs give related outputs, such as the same keys inserted in a different order.
6. **Oracle or model:** the output agrees with an independent reference.

In John Hughes's comparison of these shapes on deliberately broken code, invariants alone missed most bugs, while
comparison with a simple model caught every bug in the operation it tested and failed fastest. When time is short,
write an invariant plus a model-based property. Use metamorphic properties when a model would be as complex as the
code.

Rules for every property:

- **State the rule without restating the code.** If the assertion computes the expected value the way the code does,
  it shares the code's bugs. Prefer relationships, or an oracle that is deliberately simpler.
- **Several narrow properties beat one broad one.** Each failure then names the rule that broke.
- **Compare by meaning when shape is an implementation detail.** Two maps with the same entries can differ inside.
- **Treat a failure as a disagreement.** The code or your stated rule is wrong. Find out which before you change
  either; a wrong rule is a gap in the definition to raise with the person.

## Describe the input domain

A generator is a description of the domain the code accepts, not a list of samples. Writing it makes you say
precisely what valid input is.

- **Generate valid inputs directly; do not filter for them.** Filters and discard conditions throw cases away and
  skew what is left toward trivial inputs. Build the value so it is valid by construction.
- **Cover the whole domain, including its edges:** empty, one element, duplicates, zero, negative zero, extremes,
  NaN, unicode, time-zone boundaries. Never narrow a generator to make a property pass. Narrow the property and say
  why, or keep the excluded inputs as explicit examples.
- **Compose generators from small ones,** and use the library's derived or type-based generators for routine values.
- **Check the generator.** Assert that what it produces is valid, as you would for any other code.

## Make sure it means something

A passing property says only that no counterexample was found in the cases tried. It is weak evidence if those cases
were trivial.

- **Look at the distribution.** Label or count the generated cases (the library's statistics, labels or events) and
  confirm the interesting branches are reached in meaningful numbers.
- **See it fail.** Plant a realistic bug and confirm the property finds it, as `plan-verification` asks of every new
  check. Mutation testing does this systematically where the repository has it.
- **Steer the search when failures are rare.** Some libraries let a test reward inputs that move toward a bad region,
  such as a larger error or a longer queue.

## Run it reproducibly

- A failure must replay: record the seed or rely on the library's failure database, and turn any counterexample worth
  keeping into an explicit example so it stays as a regression check.
- Fit the number of cases to the repository's test budget. Run more in a scheduled job if the repository has one.
- Remove hidden non-determinism: wall clocks, global random state, and mutable state shared between cases or between
  shrinking attempts. Give each case fresh state and clean up after it, even on failure.
- Read the shrunk counterexample before the stack trace. It is often the whole diagnosis.

## Stateful code

For code whose risk is in the order of operations, generate sequences of operations and compare the system with a
simple model after every step. [stateful.md](stateful.md) covers the recipe. If a design model of the same behaviour
exists, it can serve as the oracle, so the design and the code are checked against one model.

## Evidence kind

A property is conformance evidence when it observes the interface the consumer depends on and states a rule from the
definition, for example "every request for another tenant's record is denied" at the API. A property over a private
helper is implementation evidence of that module's contract. Label it as `plan-verification` and `review-evidence`
describe, whichever it is.
