# Producers and consumers

Read when writing or reviewing a mechanism, a feature file that contributes to one, a phase's environment or result,
or a boundary between two phases.

A **producer** gives a value; a **consumer** takes it as given. A mechanism is a shared model that produces for
consumers it never names ([layout.md](layout.md#kinds-of-file)). Dependencies point from each consumer to the producer,
never back.

A pipeline is the first instance: each stage gives evidence, a later stage or handler takes it as given, and the
evidence table proves each hand-over ([evidence-tables.md](evidence-tables.md)). Its stages and handlers are listed in
the table itself, as [Pipelines](layout.md#pipelines) says. The rules below are for every other mechanism, such as
the settings a process starts with, whose contributions sit in their consumers' files.

## Mechanism

- **Extension points.** A mechanism declares abstract signatures for consumers to extend, such as `Setting` and
  `Value`, and the claims that hold for any contribution, such as "every started
  deployment has a value for every required setting".
- **No consumer.** It follows [No consumer in a shared model](layout.md#kinds-of-file), and its own witnesses show its
  facts are satisfiable with no contribution at all.

## Consumer

- **Its own file.** A consumer extends the extension points in its own file (`one sig ModeSetting extends Setting {}`).
  It never uses a subset signature (`in`) or a parameterized module for this; [alloy-lang](../alloy-lang/SKILL.md#producers-and-consumers)
  says why.
- **Its need in its own terms.** It states what it takes as given as a predicate over its own names, such as
  `hasMode`. A value that another phase produced is stated against the consumer's own phase's environment, never
  against the producer's raw data.
- **No free field for a produced value.** It reads the value through the producer, or through its phase's environment
  when another phase produced it (`fun mode[e: Environment]: lone Mode { e.holds[ModeSlot] & Mode }`), never from a
  field of its own that holds a copy. A copy can disagree with what the producer gives, and then every check passes
  against the copy.
- **A new shape changes the producer.** A consumer changes the mechanism only when it brings a shape the extension
  points cannot express. A new instance of an existing shape is a contribution in the consumer's own file.
- **No claim about the whole set.** A consumer checked alone sees only its own contributions, so a claim such as "every
  setting is the mode" passes there and fails once a second consumer is opened. Such a claim goes in a
  [composition file](layout.md#composition-files).

## Environment

A phase's environment is what every run of it assumes ([Phases](layout.md#phases)). The phase that assumes it owns it,
and `environment.md` states it with a signature and a `wellFormed` predicate.

- **A predicate, never a fact.** `wellFormed` says what a run relies on, and no fact states any part of it, a `one` or
  `some` multiplicity on an environment field included: declare the field `lone` or `set` and require the value in
  `wellFormed`. A fact makes every environment well formed, so a boundary passes when the result gives nothing.
- **The assume form.** Every claim inside the phase that reads the environment assumes it:
  `all e: Environment, s: Subject | wellFormed[e] implies ...`. A claim that reads no environment, such as an order
  claim over the evidence table, has nothing to assume.
- **A witness.** A `run` in `environment.md` finds a well-formed environment. When `wellFormed` contradicts itself,
  every claim in the assume form passes.
- **Contributions.** When features contribute to it, the environment is a mechanism: each feature extends its abstract
  signatures and says whether the part is needed, and a claim in the feature's file shows that its need follows from
  `wellFormed`.
- **Capabilities.** A started service, such as telemetry, is a part of the environment: an atom whose existence means
  started. Whether `wellFormed` requires it is a design decision, with its reason beside it. No stage of this phase
  needs or gives it; in the phase that starts the service, a stage gives it as evidence like any other.

## Result

`result.md` states what a completed run gives: a signature for a run, with its subject and its one outcome, which is a
failure or the result. The result is written in the producer's own words and names nothing of the phase that uses it.
Its shape often repeats the next environment's; the boundary maps one to the other, so renaming a field on either side
stops the boundary compiling, and each side reads without the other. A parameterized module does not replace it, as
[alloy-lang](../alloy-lang/SKILL.md#producers-and-consumers) says.

## Boundary

A boundary opens one phase's result and the next phase's environment ([Boundaries](layout.md#boundaries)). It holds:

- **The mapping.** A function `built` from a result to the contents of the environment it builds, and
  `pred builds[r, e] { e.holds = built[r] }`, with one equation for each field of the environment. The mapping names
  only values that both sides fix (`one sig`) or that both open from `domain/`.
- **The bridge claim,** the check that the result keeps what the environment assumes:
  `all r: Result, e: Environment | builds[r, e] implies wellFormed[e]`. It fails when a feature forgot to require
  what its environment needs, or when a needed part is missing from the mapping.
- **The check that every result builds one:** `built[r]` fits the environment's fields for every result, so a mapping
  that gives one `lone` field two values fails. Without it, no environment matches such a result and the bridge claim
  passes. Do not write it as `all r: Result | some e: Environment | builds[r, e]`: a scope is an upper bound, so
  Alloy answers with a world that lacks the environment, at any scope.
- **A check for each optional part:** when the result holds a value for it, the environment holds the part.
  `wellFormed` does not require an optional part, so the bridge claim passes when the mapping drops it.
- **The claims that span both phases,** such as one that relates what a start refused to what a request answers. No
  other file sees both.
- **A witness.** A `run` in which some result builds a well-formed environment.

The mapping has one row for each value, and review compares each row with the two sides: a row that names
another part the same slot accepts passes every check above.

"Bridge claim" names only the check that a result keeps what the environment assumes. A claim between files of one phase
is a [composition claim](layout.md#composition-files).

Every command in a boundary gives explicit scopes ([Composition files](layout.md#composition-files)).

## Example

A process starts with a configuration, and requests run in what it built. Tenancy needs a resolution mode; sign-in
reads an optional session lifetime. Each contributes a setting to startup and a slot to request:

```text
startup/configuration.md         startup's subject, a mechanism
startup/result.md                startup's result
request/environment.md           request's environment, a mechanism
features/tenancy/settings.md     opens startup only
features/tenancy/environment.md  opens request only
features/signin/settings.md      opens startup only
features/signin/environment.md   opens request only
system/startup_request.md        the boundary
```

### startup/configuration.md

````markdown
---
title: Configuration
---

# Configuration: what does a process start with?

A configuration supplies a value for some settings. It is valid when it supplies every required setting and each value
is one its setting accepts. Features add settings and values by extending `Setting` and `Value`.

```alloy
module startup/configuration

abstract sig Setting { accepts: set Value }
sig Required in Setting {}
abstract sig Value {}
sig Configuration { supplied: Setting -> lone Value }

pred valid[c: Configuration] { Required in c.supplied.Value and c.supplied in accepts }

run someValid { some c: Configuration | valid[c] and some Required } for 4
run missing { some c: Configuration | not Required in c.supplied.Value } for 4
run notAccepted { some c: Configuration | not c.supplied in accepts } for 4
```
````

### startup/result.md

````markdown
---
title: Startup result
---

# Startup: what does a completed start give?

A start takes one configuration. A valid one gives a started deployment that holds the supplied settings; any other
gives a refusal.

```alloy
module startup/result
open startup/configuration

abstract sig Outcome {}
sig Refused extends Outcome {}
sig StartedDeployment extends Outcome { settings: Setting -> lone Value }
sig Start { configuration: one Configuration, outcome: one Outcome }

fact outcomes {
  all s: Start | valid[s.configuration]
    implies s.outcome in StartedDeployment and s.outcome.settings = s.configuration.supplied
    else s.outcome in Refused
  Outcome in Start.outcome
}

-- DEPLOY-001
assert startedHasEveryRequired { all d: StartedDeployment | Required in d.settings.Value }
check startedHasEveryRequired for 4

run starts { some s: Start | s.outcome in StartedDeployment and some Required } for 4
run refuses { some s: Start | s.outcome in Refused } for 4
```
````

### request/environment.md

````markdown
---
title: Request environment
---

# Request environment: what does every request assume?

An environment holds a part in some slots. It is well formed when every needed slot holds a part and each part fits its
slot. Features add slots and parts by extending `Slot` and `Part`.

```alloy
module request/environment

abstract sig Slot { fits: set Part }
sig Needed in Slot {}
abstract sig Part {}
sig Environment { holds: Slot -> lone Part }

pred wellFormed[e: Environment] { Needed in e.holds.Part and e.holds in fits }

run someWellFormed { some e: Environment | wellFormed[e] and some Needed } for 4
```
````

### features/tenancy/settings.md and features/tenancy/environment.md

````markdown
---
title: Tenancy settings
---

# Tenancy: which setting chooses the resolution mode?

Tenancy contributes one required setting, whose value names a resolution mode.

```alloy
module features/tenancy/settings
open startup/configuration

one sig ModeSetting extends Setting {}
abstract sig ModeText extends Value {}
one sig HostText, StaticText extends ModeText {}

-- TEN-001
fact modeSetting { ModeSetting in Required and ModeSetting.accepts = ModeText }

run staticText { some c: Configuration | valid[c] and c.supplied[ModeSetting] = StaticText } for 4
```
````

````markdown
---
title: Tenancy environment
---

# Tenancy: which resolution mode does a request take as given?

Tenancy needs one slot, which holds a resolution mode, and takes that mode as given.

```alloy
module features/tenancy/environment
open request/environment

one sig ModeSlot extends Slot {}
abstract sig Mode extends Part {}
one sig HostMode, StaticMode extends Mode {}

fact modeSlot { ModeSlot in Needed and ModeSlot.fits = Mode }

fun mode[e: Environment]: lone Mode { e.holds[ModeSlot] & Mode }
pred hasMode[e: Environment] { one mode[e] }

-- TEN-002
assert everyRequestHasMode { all e: Environment | wellFormed[e] implies hasMode[e] }
check everyRequestHasMode for 4

run staticMode { some e: Environment | wellFormed[e] and mode[e] = StaticMode } for 4
```
````

### features/signin/settings.md and features/signin/environment.md

The same shape with an optional part, so each file says that it is not required. Only the blocks are shown.

```alloy
module features/signin/settings
open startup/configuration

one sig LifetimeSetting extends Setting {}
abstract sig LifetimeText extends Value {}
one sig HourText, DayText extends LifetimeText {}

-- SIGN-001
fact lifetimeSetting { LifetimeSetting not in Required and LifetimeSetting.accepts = LifetimeText }

run dayText { some c: Configuration | valid[c] and c.supplied[LifetimeSetting] = DayText } for 4
```

```alloy
module features/signin/environment
open request/environment

one sig LifetimeSlot extends Slot {}
abstract sig Lifetime extends Part {}
one sig Hour, Day extends Lifetime {}

-- SIGN-002
fact lifetimeSlot { LifetimeSlot not in Needed and LifetimeSlot.fits = Lifetime }

fun lifetime[e: Environment]: lone Lifetime { e.holds[LifetimeSlot] & Lifetime }

run dayLifetime { some e: Environment | wellFormed[e] and lifetime[e] = Day } for 4
```

### system/startup_request.md

````markdown
---
title: Startup to request
---

# Startup to request: does every started deployment build what requests assume?

`reads` says which part each setting's value becomes, and `built` which slot holds it. The scope leaves room for both
features' values and parts together.

```alloy
module system/startup_request
open startup/result
open request/environment
open features/tenancy/settings
open features/tenancy/environment
open features/signin/settings
open features/signin/environment

fun reads: Value -> Part {
  HostText -> HostMode + StaticText -> StaticMode + HourText -> Hour + DayText -> Day
}
fun built[d: StartedDeployment]: Slot -> Part {
  ModeSlot -> d.settings[ModeSetting].reads + LifetimeSlot -> d.settings[LifetimeSetting].reads
}
pred builds[d: StartedDeployment, e: Environment] { e.holds = built[d] }

-- SYS-001
assert buildsWellFormed {
  all d: StartedDeployment, e: Environment | builds[d, e] implies wellFormed[e]
}
check buildsWellFormed for 3 but 2 Setting, 4 Value, 2 Slot, 4 Part

-- SYS-002
assert everyResultBuildsOne { all d: StartedDeployment, s: Slot | lone built[d][s] }
check everyResultBuildsOne for 3 but 2 Setting, 4 Value, 2 Slot, 4 Part

-- SYS-003
assert suppliedLifetimeArrives {
  all d: StartedDeployment, e: Environment |
    builds[d, e] and some d.settings[LifetimeSetting] implies some lifetime[e]
}
check suppliedLifetimeArrives for 3 but 2 Setting, 4 Value, 2 Slot, 4 Part

run bothBuilt {
  some d: StartedDeployment, e: Environment |
    builds[d, e] and wellFormed[e] and mode[e] = StaticMode and lifetime[e] = Day
} for 3 but 2 Setting, 4 Value, 2 Slot, 4 Part
```
````

Dropping `ModeSetting in Required` breaks SYS-001 while every other file still passes: each phase holds alone, and the
hand-over does not. A `reads` that maps `HostText` to both modes breaks only SYS-002, and one with no row for `HourText`
only SYS-003.
