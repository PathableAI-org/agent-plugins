---
name: design-models
description: Use when deciding whether a design needs a formal model checked across every interleaving (Quint, TLA+, P or similar), when scoping, writing, reviewing or reading the results of such a model, or when a model's results are offered as evidence. Covers the mental model, when it pays, how to scope it and what a passing check proves. Not a language reference.
---

# Design models

A design model describes every behaviour a system is allowed to have, not one run of it. A model checker explores
those behaviours, within bounds you choose, and returns the shortest trace that breaks a property. That makes it the
technique for risk that lives in the order of events: concurrency, failures, retries and rare interleavings nobody
thought to write a test for.

A model checks the **design**, not the code. For where it fits among the other kinds of evidence, use the
`plan-verification` and `verification-principles` skills; for checking code against a model, use `property-testing`.

**The repository wins.** Use the specification language, skills, layout, traceability and check commands the
repository already has. Language and tool skills own syntax, operators and command lines; this skill is the judgment
around them and names no tool. If the repository has no modelling setup and a model is worth writing, propose one to
the person rather than adding it yourself.

When the model is part of a feature spec written before development, the `formal-specs` plugin's `spec-writing` skill
says where it sits in the spec and which claims it holds, and its `spec-check` skill says how to check it.

## The mental model

- **State:** the few variables that decide the question, such as a request's phase and its response.
- **Initial states:** what those variables may be at the start.
- **Actions:** each is a guard (when it may happen) and the change it makes. Together they are the next-state
  relation. Where the environment could do several things, the model chooses nondeterministically, so the checker
  tries every choice.
- **Behaviour:** any sequence of states that starts in an initial state and moves only by allowed actions. The model
  is the set of all of them.
- **Properties:** statements about every behaviour, which the tools try to break.

Every property is a safety property, a liveness property or a combination of the two:

| Kind     | Meaning                           | Broken by                                                | Written as                                      |
| -------- | --------------------------------- | -------------------------------------------------------- | ----------------------------------------------- |
| Safety   | Something bad never happens       | A finite trace that ends in the bad state                | An invariant over a state or a step             |
| Liveness | Something good eventually happens | An infinite behaviour where it never comes, often a loop | A temporal property, with a fairness assumption |

**Fairness** says an action that stays possible is not ignored forever. Without it, a model that may do nothing fails
every liveness property, so liveness almost always needs one. Fairness may oblige the system to act eventually; it
must never forbid a step the actions allow.

**Abstraction** keeps a model small: one action can stand for a thousand lines of code, and one nondeterministic
choice for a subsystem not yet modelled. **Refinement** links levels: a detailed model refines an abstract one when
every behaviour of the detailed one, with its extra details hidden, is a behaviour of the abstract one.

## When it pays

Most code does not need a model; a few precise sentences specify it. A model pays when tools can check something
reading cannot, which usually means several of these hold:

- Several actors act at once or out of order: concurrent requests, replicas, workers, retrying clients, a client and
  a server that both hold state.
- Failures are part of the design: crashes, timeouts, partial writes, lost, duplicated or reordered messages.
- A violation would be costly and hard to see: lost or leaked data, a broken security or tenant boundary, money, an
  audit trail.
- The protocol or lifecycle is new, about to change, or about to be optimised.
- People disagree, or are unsure, about what should happen in an edge case.

It is a poor fit when the logic is a function of its inputs (use examples and property tests), when the risk is
performance, layout or copy, or when the code is an experiment. It pays most before the code exists, when the design
is cheapest to change. Industry reports of these bugs describe traces dozens of steps long that had passed design
review, code review and extensive testing.

## Scope by the question

A good model answers one design question with the fewest variables that can still get it wrong.

1. **Name the question first,** such as "can a request without a session reach a route?" Leave out everything that
   cannot change the answer.
2. **Model what must hold, not how the code does it.** Do not mirror control flow, helpers or data layouts.
3. **Turn each collaborator into a nondeterministic choice:** "found or not found", "delivered, dropped, duplicated
   or reordered". The checker tries every answer, which is stronger than a stub. A later model can refine the choice.
4. **Choose the grain of each action on purpose.** An action happens all at once, and a large one hides races. Split
   actions as finely as the question needs, and no finer.
5. **Give no actor knowledge it could not have.** A guard should read only what that actor could observe.
6. **Keep constants tiny:** two or three requests, nodes or values. Most design bugs show up there, and the state
   space grows exponentially with each one. That is a working assumption, not a proof, so say so.
7. **Write down what the model leaves out,** in the model itself: failures, timeouts, concurrency between requests.
   The list says what a passing check does not cover, and it is the backlog for the next model.

Start from a tiny core that checks, and keep it checking as you extend it. A series of small models, each refining
the last, beats one large model that never finishes.

## Write properties that can fail

- **Start from what must go right,** then let the environment do everything it may. Do not design the happy path and
  add failures later.
- **Safety first.** Add liveness when "eventually" is the real requirement, and state the fairness it depends on.
  Liveness checks are slower, so run them separately with smaller constants.
- **Keep type invariants apart from correctness invariants,** so a failure says which kind broke.
- **Do not write liveness as safety without saying so.** A step budget plus a deadlock check can stand in for
  "eventually answered" in a straight-line lifecycle. It depends on the model's own bookkeeping, and breaks quietly
  once retries or loops appear.

## Guard against a pass that proves nothing

The most dangerous result is a green check over behaviours nobody reaches.

- **Check reachability.** For every outcome that matters, show that some trace reaches it (a witness, observation or
  reachability check). An invariant over unreachable states holds trivially.
- **Break it on purpose.** Plant a realistic design bug and confirm an invariant catches it, as `plan-verification`
  asks of every new check.
- **Check for deadlock.** A model that gets stuck stops producing behaviours and can hide violations. Model the
  intended end as an explicit step that changes nothing, so a real deadlock stands out.
- **Distrust over-constrained guards and environments.** If a bug cannot happen in the model, ask whether it cannot
  happen in the system.

## What a result proves

Every failure comes with a concrete trace, so a model never raises a false alarm about itself. The open question is
always whether the model is faithful. A pass proves only what its method covers:

| Method                        | A pass means                                                    |
| ----------------------------- | --------------------------------------------------------------- |
| Typecheck                     | The model hangs together                                        |
| Hand-written scenario         | That one scenario behaves as intended                           |
| Random simulation             | No violation was found in the traces sampled. It proves nothing |
| Explicit-state model checking | Every reachable state satisfies it, for these constants         |
| Symbolic bounded checking     | Every behaviour up to this many steps satisfies it              |
| Inductive invariant           | It holds for behaviours of any length, for these constants      |
| Machine-checked proof         | It holds for every value of the constants                       |

Simulate for fast feedback while the model is changing. Check exhaustively once it settles. Keep induction and proof
for the property that most needs to hold forever.

**Read the counterexample before changing anything.** If the trace is a real scenario, the design has a hole: fix the
design, and the model with it. If the trace is impossible, the model lacks a constraint the system has: add it, and
write down why it holds.

## Evidence kind

A checked model is evidence that the **design** satisfies the definition, within the stated bounds and abstractions.
It is neither conformance nor implementation evidence about the code, which can diverge from the design. When
presenting it, state the method, the constants or step bound, the reachability checks and what the model leaves out.

To connect it to the code, either let the model drive the code (generate traces from it and replay them against the
implementation, as a model-based property) or check the code against the model (record what the running system does
and check each record is a behaviour the model allows). The first is usually cheaper. Either works best when actions
match events you can observe at a boundary, such as requests, responses and messages, rather than internal state.
`property-testing` covers using a design model as the oracle.
