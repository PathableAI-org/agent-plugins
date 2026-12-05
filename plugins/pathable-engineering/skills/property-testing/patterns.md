# Property patterns

Shapes that cover almost every useful property, ordered roughly from cheapest to strongest. They are prompts, not
laws to impose on every function: check each against the contract before you assert it.

| Pattern | What it checks | Example | Watch for |
| --- | --- | --- | --- |
| Does not crash | Any valid input completes without an exception, hang or server error | Arbitrary valid requests to an endpoint | Only useful where totality is the contract; it says nothing about correctness |
| Invariant | The output always satisfies a structural rule | A balanced tree stays balanced; output length equals input length | Alone, it misses most wrong answers |
| Round trip | An operation then its inverse gives back an equivalent input | Decoding an encoded value; parsing printed output | Passes when both sides share a bug, and says nothing about inputs the encoder never produces; add examples of the real format |
| Idempotence | Applying the operation twice equals applying it once | Normalising text; re-running a migration | Only where repeating is meant to be harmless |
| Postcondition | One call's result relates correctly to its arguments | After inserting a key, looking it up returns its value | Choose inputs whose outcome is easy to predict instead of computing it |
| Easy to verify | The result is checked without computing it | Sorted output is ordered and is a permutation of the input; tokens join back into the original string | Check every part of the rule, not just one |
| Metamorphic | Related inputs give related outputs | The same keys inserted in a different order give an equivalent map; adding a filter never adds results | Hold the other inputs fixed; compare by meaning, not shape |
| Induction | A rule for a larger input follows from smaller ones | The total of a list plus one item is the old total plus that item | Complete only if every value can be built from the operations covered |
| Oracle | The output agrees with an independent reference | An optimised function against the slow obvious version; a new service against the old | The oracle must not share the code under test or its assumptions |
| Model | Each operation agrees with a simple abstract model | A dictionary standing in for a cache; a list standing in for a queue | A model that needs the same cleverness as the code is a copy of it |

## What the comparison found

John Hughes wrote each kind of property for eight deliberately broken binary search tree implementations:

- Invariant properties alone missed five of the eight bugs, and an invalid generator produced false failures.
- Every bug was caught by at least one postcondition, one metamorphic and one model-based property.
- Model-based properties caught every bug in the operation they tested, failing after about 6 cases on average,
  against about 77 for postconditions and 56 for metamorphic properties.
- Metamorphic properties weakened by preconditions missed bugs that their stronger forms caught.

His advice: pair invariants with a model when time is short; use metamorphic properties when a model would be too
complex or too close to the implementation; test the generators; and do not replicate the code in the tests.

## Lessons from the original work

- **Writing properties finds specification bugs.** In QuickCheck's first case studies, one unifier had no code bugs
  at all; the stated rule was wrong. Finding that is a result, not a failure of the test.
- **Distribution decides whether passing means anything.** In the same study over 95% of generated cases were
  trivial until a dedicated generator replaced the default, and a filtered generator for ordered lists produced
  almost only short lists.
- **Shrinking that reruns the generator keeps every reduced case valid.** Libraries that shrink the generator's
  choices, rather than the value by its type, never produce a counterexample the generator could not have made. With
  a type-based shrinker, restate validity in the property or the shrinker.
