# Stateful and model-based properties

When the risk is in the order of operations rather than in one input, generate sequences of operations. Most
property-testing libraries support this as state-machine, rule-based or model-based testing. The recipe is the same
in each.

## Recipe

1. **Write a model:** the simplest thing that describes correct behaviour, often a dictionary, list, set or counter.
   It should be obviously right, not fast.
2. **List the operations** a consumer can perform. Give each a precondition saying when it is allowed, given the
   model's state.
3. **Generate sequences.** Run each operation against the real system and the model, and after every step check that
   their observable results agree. Check the invariants that must always hold.
4. **Shrink to the shortest failing sequence.** The report is a short program of calls that reproduces the failure.
   Keep it as an explicit example once the bug is fixed.

## Rules

- **Use preconditions, not discards,** to skip operations that are not valid yet. Discarding whole runs wastes cases
  and skews the sequences toward short ones.
- **Feed earlier results into later steps.** Operations that create things (records, handles, ids) should produce
  values that later operations use, so sequences reach deep states instead of acting on things that do not exist.
- **Keep the model dumber than the system.** It decides every outcome itself. It never asks the system under test what
  the answer should be.
- **Observe through the consumer's interface.** Compare what a consumer could see, not internal fields, so the
  property survives a rewrite to the same contract.
- **Give each sequence fresh state,** including each shrinking attempt, and release resources even when a step fails.

## Concurrency

To look for races, run the same generated operations from several workers at once and check that the observed
results match some sequential order of those operations on the model. This is linearisability checking. Failures can
be intermittent, so record the seed and schedule, and repeat a failing case before you trust a fix.

## Relation to design models

A model checker explores every interleaving of a design model; a stateful property explores sampled sequences
against the real code. They answer different questions: whether the design is right, and whether the code follows
it. When a design model exists, use it, or a direct translation of it, as the property's model so both checks
share one statement of correct behaviour. The `design-models` skill covers writing and scoping such a model.
