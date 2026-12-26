---
name: spec-check
description: Use when checking a spec's Alloy or Quint files, or judging what a spec check proved - typecheck, witnesses, invariants and assertions, a planted bug per invariant, exhaustive versus sampled results and how to report them. Applies to spec files written with spec-writing.
---

# Checking a spec

A spec check is worth something only if it could have failed. This skill is the run order, the guards against a pass
that proves nothing and the report format. It extends the "Guard against a pass that proves nothing" and "What a result
proves" parts of `design-models` to Alloy and evidence tables; read those for the reasoning.

**The repository wins.** Use the check commands the planning file's `## Specs` section names. Otherwise use the tools'
standard commands below. `alloy-lang` and `quint-lang` hold the command details.

## Run order

Run the steps in order for every spec file you were given. Run all of them even after one fails, and report each.

1. **Extract and typecheck.** Tangle each literate Quint file with `lmt` and typecheck every `.qnt` it writes. Run each
   literate Alloy file; a syntax or type error stops Alloy before any command runs.
2. **Witnesses.** Every outcome that matters must be reachable: an Alloy `run` that is satisfiable (SAT), or a Quint
   witness reached in at least one trace. In Quint 0.35 and later a witness is an `observation` definition, and
   `quint run` reports how many traces reached it; older versions use `--witnesses`. A witness that finds nothing means the model may be empty or
   over-constrained, and every check that passes over it is in doubt.
3. **Claims.** Run every Alloy `check` and every Quint invariant that cites a claim. An Alloy `check` passes when it is
   unsatisfiable (UNSAT: no counterexample within the scope) and fails when it is SAT. A Quint invariant passes when no
   trace violates it.
4. **Planted bugs.** For each claim-bearing check, make a scratch copy of the file, plant one realistic design bug, and
   confirm that check fails. Good bugs remove a guard, split an atomic step in two, drop a fact the claim relies on, or
   add a shortcut stage to an evidence table, or change one row of a decision table. When you were given requirement
   files, which may include operations expectations, also read the sentences each claim serves (the claim map, in the
   spec folder's `README.md`, links them), and for each "never", "only" and "whatever" in them plant the design that
   does the opposite. When you were given `planted`, plant each of those bugs again too, so the report compares the
   same bugs. When a planted bug that drops a fact or clause is not caught, first test whether the other facts imply
   that clause: in a scratch copy without it, check the clause as an assertion from the remaining facts. When that
   check passes, the clause is redundant: report the bug as not caught, redundant fact, with the facts that imply it
   and the scope of that check, and plant another bug for that check. A check no realistic bug breaks is vacuous:
   report it. The planted bugs go in your report, and the lead lists them in the pull request body, never in a spec
   file.
5. **Judge what the checks are worth.** Report any check that cites no claim or outcome, any invariant that restates
   a guard or a fact, any assertion that regroups a decision table's rows, and any accepted claim that no check,
   evidence table or rules file holds. A computation claim a rules file holds as properties and named examples is not a
   gap, but no tool checked it: name each claim that only a rules file holds as reviewed, not tool-checked, so a pass
   is not read as evidence for it. These lists say what the pass does not cover. Whether such a claim could be
   modelled, and whether a check says what its claim says, is the `translation-reviewer` agent's to judge. Never add a check to raise a count; a missing check is a gap for the lead to put
   to the person.
6. **Clean up.** Delete the scratch copies. Leave the spec files exactly as you found them.

## Exhaustive or sampled

Say which method every result came from. The method sets what a pass means:

| Method | A pass means |
| --- | --- |
| Alloy `check ... for N` | No counterexample exists up to N atoms of each signature, and within the integer bit width |
| Alloy `check ... for N but 1..M steps` (temporal) | As above, for every trace of up to M steps |
| Quint `run` (random simulation) | No violation in the traces sampled. It proves nothing |
| Quint `verify` (bounded model checking) | Every behaviour up to the step bound satisfies it, for these constants |
| Quint `verify --inductive-invariant` | It holds for behaviours of any length, for these constants |

Prefer an exhaustive method once a model settles. When only simulation could run, say so, give the sample count and
step bound, and never call the result a proof.

## Phases and boundaries

When the spec has [phases](../spec-writing/SKILL.md#phases), the place of a failure says what broke:

- **In a phase,** its own files or a feature file that opens it: the phase is wrong under its own assumptions.
- **In a boundary:** each phase holds alone, and the hand-over between them does not.

Report each result under its phase or boundary. A file is checked with every file it opens, so a boundary runs again
when either side changes. To check one phase alone, select by reverse dependency: its files and every file that opens
one of them, directly or through another file, boundaries included. Never select by folder, which skips the boundaries
and the feature files.

Alloy does not notice a file that opens the wrong phase. A repository may add two structural checks over the `open`
lines, followed through every file they open:

1. No file outside `system/` reaches the files of two phases.
2. Every boundary reaches the result of one phase and the environment of the next.

## When a check fails

A failure comes with a counterexample. Read it before changing anything, and describe it in domain words: "two
members both saw 9:00 free, then both saved a booking". Then it is a question for the person, with these options:

- **Change the design.** The spec gives the reason beside the row, fact or action that changed, in the present tense,
  and keeps the counterexample as a witness or named example of the settled outcome. The trace and who chose go in the
  pull request body.
- **Add a missing fact or guard** the real system has, and write down why it holds.
- **Correct the claim**, if the claim itself was wrong.
- **Make it a product decision**, when the outcome the trace forces is one the boundary test in `requirement-writing`
  gives to a requirement or operations expectation. That contract changes first; the claim waits for it to merge.

Never add a guard, shrink a scope, drop an invariant or reword a claim to make a check pass without that choice.

## Report

```text
Files: <each spec file, and each .qnt it tangled to; with phases, grouped by phase or boundary, a feature file under the phase it opens>
Typecheck: <passed | failed, with the first error>
Witnesses:
  - <run or witness name> (<claim IDs or outcome>): found | not found, with the trace count for a Quint witness
Claims:
  - <with phases: [<phase or boundary>]> <claim ID> <check name>: passed | failed — <method and bounds: "Alloy for 4", "Alloy for 3, 1..5 steps", "simulated 5000 x 10 steps", "verify 12 steps">
    <for a failure, the counterexample in domain words, then the raw trace or instance>
Planted bugs:
  - <claim ID> <bug planted>: caught by <check> | not caught | not caught, redundant fact: <the facts that imply it>, <scope>
    <for a bug planted from requirement text: from <requirement ID>: "<the sentence>">
Constants: <each runnable model's constants, and whether its header says why they suffice>
Worth: <checks that cite nothing or restate the model, and claims no check, table or rules file holds; or none>
  Reviewed, not tool-checked: <each claim only a rules file holds, or none>
Not run: <anything you could not run and why, or none>
```
