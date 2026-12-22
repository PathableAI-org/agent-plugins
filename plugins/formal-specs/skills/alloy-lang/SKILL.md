---
name: alloy-lang
description: Alloy 6 language and command-line reference - signatures, fields and multiplicities, facts, predicates, functions and assertions, run and check with scopes, integers, mutable state and temporal operators, literate Markdown files, running alloy.jar exec and reading its instances and counterexamples. Use when writing, fixing or running an Alloy model, or reading its output.
---

# Alloy 6

Alloy describes structures as sets and relations and searches for instances within a bounded scope. A `run` asks "is
there an instance?"; a `check` asks "is there a counterexample?". For what to put in a spec's Alloy files, use
`spec-writing`; for judging results, use `spec-check`. This skill is the language and the tool.

Tested with Alloy 6.2.0, the single jar from the alloytools/org.alloytools.alloy GitHub releases, which needs Java 17
or later. Every snippet here was run with it.

## Language

### Signatures and fields

```alloy
sig User {}
abstract sig Role {}
one sig Admin, Member extends Role {}       -- exactly one atom each
sig Team { members: set User, admins: set User }
sig Room { team: one Team }                  -- every room has exactly one team
sig Booking { room: one Room, holder: one User, start: one Int, end: one Int }
sig Slot in Booking {}                       -- subset signature
```

- Multiplicities on a field: `one` (exactly one), `lone` (zero or one), `some` (one or more), `set` (any number).
- Signature multiplicities: `one sig`, `lone sig`, `some sig`. An `abstract sig` with `extends` children has only their
  atoms; one with no children has atoms of its own, like any signature. Children of one parent are disjoint.
- A field `f: A -> B` on `sig S` is a ternary relation `S -> A -> B`.
- An appended fact block after a signature applies to every atom: `sig Room {} { some team.members }`.

### Expressions

| Expression | Meaning |
| --- | --- |
| `r.team` | Join: the team of room `r`; on a set, the union |
| `~team` | Transpose: from teams to rooms |
| `^flow`, `*flow` | Transitive closure, reflexive-transitive closure |
| `A + B`, `A - B`, `A & B` | Union, difference, intersection |
| `A -> B` | Product |
| `r <: f`, `f :> r` | Domain and range restriction |
| `f ++ g` | Override |
| `#s` | Cardinality (an `Int`, so it is bounded by the bit width) |
| `none`, `univ`, `iden` | Empty set, every atom, identity relation |

### Formulas

```text
all b: Booking | b.start < b.end
some disj a, b: Booking | a.room = b.room     -- two distinct bookings
no b: Booking | b.holder not in b.room.team.members
lone t: Team | Admin in t.members
x in S          x = y          not p          p and q          p or q          p implies q          p iff q
let t = r.team | some t.admins
```

### Paragraphs

```alloy
fact holdersAreMembers { all b: Booking | b.holder in b.room.team.members }  -- always assumed
pred overlap[a, b: Booking] { a.room = b.room and a.start < b.end and b.start < a.end }
fun bookingsOf[u: User]: set Booking { holder.u }
assert noDoubleBooking { no disj a, b: Booking | overlap[a, b] }              -- checked, not assumed
```

Several lines in a block are joined with `and`. Comments are `--`, `//` or `/* */`.

### Commands and scopes

```alloy
run twoTeams { some disj t1, t2: Team | some t1.members & t2.members } for 3
check noDoubleBooking for 4 expect 1
check noDoubleBooking for 4 but exactly 2 Room, 5 Int expect 1
run {} for 3 but 2 Team expect 1
```

These two checks are meant to find a counterexample: no fact in the [Paragraphs](#paragraphs) example rules out
two overlapping bookings for one room, so `noDoubleBooking` does not hold, and `expect 1` records that.

- `for N` caps every top-level signature at N atoms. Scopes are **upper bounds**: an instance with zero atoms is
  allowed. Use `exactly N` or a `some` constraint in the command when an empty world would make a check vacuous.
- The default scope is 3, with integers of bit width 4.
- `expect 1` (an instance is expected) or `expect 0` documents the intended outcome.
- A `run` that is SAT found an instance. A `check` that is UNSAT found no counterexample within the scope; SAT means a
  counterexample.

### Integers

`Int` is bounded by the bit width: the default `4 Int` gives -8 to 7. Arithmetic wraps on overflow unless the
command line passes `-n` (`--nooverflow`). Keep times and amounts as small integers, give a width that fits them
(`but 5 Int` gives -16 to 15) and avoid `#` comparisons that can overflow. Arithmetic uses functions: `plus[a, b]`,
`minus[a, b]`, `mul[a, b]`, `div[a, b]`, and `a < b`, `a =< b`, `a >= b`.

### Mutable state and time (Alloy 6)

Mark what changes with `var`. A primed name is its value in the next state, and the temporal operators range over a
trace.

```alloy
sig Room {}
var sig Booked in Room {}

pred book[r: Room] { r not in Booked and Booked' = Booked + r }
pred cancel[r: Room] { r in Booked and Booked' = Booked - r }
pred skip { Booked' = Booked }

fact init { no Booked }
fact transitions { always (skip or some r: Room | book[r] or cancel[r]) }

check bookedAfterBook { always all r: Booked | once book[r] } for 2 but 1..4 steps expect 0
run someBooked { eventually some Booked } for 2 expect 1
```

- Future: `always`, `eventually`, `after`, `until`, `releases`. Past: `historically`, `once`, `before`, `since`.
- `for ... but 1..N steps` bounds the trace length. Traces are lassos: they end in a loop, so include a `skip` step or
  there may be no instances at all.
- `steps` is a keyword; don't use it as a name.
- Which claims temporal Alloy holds, and which go in Quint instead, is `spec-writing`'s rule in
  [Temporal Alloy or Quint](../spec-writing/SKILL.md#temporal-alloy-or-quint).
- The step bound is above the number of stages in the pipeline's longest run, so that the longest run finishes and
  loops, and the spec lists it under Limits.

### Producers and consumers

For a model that other files contribute to, as `spec-writing`'s producers reference describes it:

- **`extends` from the consumer's file.** `one sig ModeSetting extends Setting {}` in a file that opens the producer
  adds to the producer's abstract signature. Files that open the producer, directly or through each other, share its
  signatures, so a composition that opens two consumers sees one `Configuration`. Children of one parent are disjoint,
  so two consumers' settings are never the same atom, and renaming a producer's signature stops the consumer compiling.
- **Not `in`.** A subset signature (`sig ModeSetting in Setting {}`) lets two consumers' atoms be the same atom.
- **Not a parameterized module.** `module config[S]` opened by two consumers gives each its own copy of the producer's
  signatures, so the composition cannot name one configuration.
- **A file sees only what it opens.** Checked alone, a consumer's abstract signature holds only its own children, so a
  claim about every child passes there and fails in a file that opens more consumers.
- **One scope for every child.** The children of an abstract signature share its scope (`for 3 but 5 Value`), so the
  atoms of every consumer a file opens count against one bound.

### Assumed in one file, proved in another

For a phase's environment and the boundary that builds it, as `spec-writing`'s producers reference describes them:

- **A predicate, not a fact.** `pred wellFormed[e: Environment]` is assumed where a claim uses it
  (`all e: Environment | wellFormed[e] implies ...`) and asserted in the file that proves it
  (`builds[r, e] implies wellFormed[e]`). A fact holds in every file that opens it, so the assertion proves nothing.
  `sig Environment { mode: one Mode }` is such a fact; declare the field `lone`.
- **Not `var`.** An environment is fixed for a run, so in a temporal model none of its fields is `var`.
- **No `some` over atoms a result needs.** `check { all r: Result | some e: Environment | builds[r, e] }` fails at any
  scope, `exactly` included, because an instance may lack that environment. Write what `r` builds as a function
  and check that its value fits the field (`all r: Result, s: Slot | lone built[r][s]`).

## Literate Markdown

Alloy reads `.md` files directly. The file must start with a YAML header between `---` lines (at least one key, such
as `title`), and Alloy concatenates the fenced blocks labelled `alloy` in order. It ignores other blocks, such as
`quint` blocks.

## Running

```sh
java -jar alloy.jar exec -f -o <output dir> <file>.md       # every command in the file
java -jar alloy.jar exec -f -o <output dir> -c noDoubleBooking <file>.md
java -jar alloy.jar exec -q -t text -o - -c noDoubleBooking <file>.md   # solutions to the console
```

- Without `-c`, every command runs. `-c` takes a name, a wildcard or an index.
- `-f` clears the output directory first. `-r N` asks for up to N solutions. `-n` excludes overflowing instances.
- Output is one summary line per command, such as `00. check noDoubleBooking  0  1/1  SAT` (a counterexample),
  `00. check bookedAfterBook  0  UNSAT` (none) or `01. run twoTeams  0  1/1  SAT`, plus one
  `<command>-solution-<n>.md` per solution and a `receipt.json`.
- A syntax or type error stops the run before any command, with a line and column.

## Reading an instance

A solution file lists every signature and field as a set of tuples, such as `this/Booking={Booking$0, Booking$1}` and
`this/Booking<:room={Booking$0->Room$0, Booking$1->Room$0}`. Atoms are named by signature and index. For a temporal
model each state is listed in order, with the state the trace loops back to.

To explain a counterexample, name the atoms in domain words ("two bookings for one room, 1 to 3 and 2 to 4"), and say
which fact would have ruled it out. Check first that it isn't vacuous: a counterexample with no atoms in the
signatures that matter usually means the scope allowed an empty world.

## Common mistakes

- **Empty worlds.** Scopes are upper bounds, so `check` can pass, or fail, on an instance with no atoms at all.
  Constrain the command, and back every check with a `run` that shows a non-empty instance.
- **Facts that state the claim.** A fact that repeats the assertion makes the check pass trivially. Facts are what the
  stored data enforces; the assertion is what must follow from them.
- **Contradictory facts.** If the facts contradict, every `check` passes and every `run` fails. A witness `run` catches
  this.
- **Integer overflow.** Sums and `#` wrap at the bit width. Raise the width or pass `-n`.
- **Missing stuttering step.** A temporal model without `skip` may have no traces.
- **Reserved words** as names: `steps`, `var`, `always`, `after`, `open`, `module`, `this`, `seq`.
