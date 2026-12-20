# Producers and consumers

Read when writing or reviewing a mechanism, a feature file that contributes to one, or a composition file that proves
a hand-over between them.

A **producer** gives a value; a **consumer** takes it as given. A mechanism is a shared model that produces for
consumers it never names ([layout.md](layout.md#kinds-of-file)). Dependencies point from each consumer to the producer,
never back.

A pipeline is the first instance: each stage gives evidence, a later stage or handler takes it as given, and the
evidence table proves each hand-over ([evidence-tables.md](evidence-tables.md)). Its stages and handlers are listed in
the table itself, as [Pipelines](layout.md#pipelines) says. The rules below are for every other mechanism, such as
configuration or telemetry, whose contributions sit in their consumers' files.

## Mechanism

- **Extension points.** A mechanism declares abstract signatures for consumers to extend, such as `Setting` and
  `Value`, and the claims that hold for any contribution, such as "a valid configuration gives a value for every
  required setting".
- **No consumer.** It follows [No consumer in a shared model](layout.md#kinds-of-file), and its own witnesses show its
  facts are satisfiable with no contribution at all.

## Consumer

- **Its own file.** A consumer extends the extension points in its own file (`one sig ModeSetting extends Setting {}`).
  It never uses a subset signature (`in`) or a parameterized module for this; [alloy-lang](../alloy-lang/SKILL.md#producers-and-consumers)
  says why.
- **Its need in its own terms.** It states what it takes as given as a predicate over its own names, such as
  `hasMode`.
- **No free field for a produced value.** It reads the value through the producer
  (`fun mode[c: Configuration]: lone ResolutionMode { c.given[ModeSetting] & ResolutionMode }`), never from a field of
  its own that holds a copy. A copy can disagree with what the producer gives, and then every check passes against the
  copy.
- **A new shape changes the producer.** A consumer changes the mechanism only when it brings a shape the extension
  points cannot express. A new instance of an existing shape is a contribution in the consumer's own file.
- **No claim about the whole set.** A consumer checked alone sees only its own contributions, so a claim such as "every
  setting is the mode" passes there and fails once a second consumer is opened. Such a claim goes in a
  [composition file](layout.md#composition-files).

## Bridge claims

A composition file opens the mechanism and the consumers of one hand-over, and proves it with one **bridge claim** per
consumer need: the value the consumer takes as given is the value the producer gives. The assertion assumes what the
producer gives (a valid configuration) and concludes the consumer's need (`hasMode`). A bridge claim fails when the
consumer forgot to require what it takes, or accepts a value the producer never gives it.

Every command in a composition file gives an explicit scope for each extension point
([Composition files](layout.md#composition-files)).

## Example

A process starts with a configuration. Tenancy needs a resolution mode; sign-in reads an optional session lifetime.
Four files, at paths from the spec root:

```text
config.md                     mechanism
features/tenancy/settings.md  consumer
features/signin/settings.md   consumer
system/start.md               composition file for process start
```

### config.md

````markdown
---
title: Configuration
---

# Configuration: what does a process start with?

A configuration names the settings that are required and those that are supplied. It is valid when every required
setting is supplied, and then it gives one value for each supplied setting; an invalid configuration gives nothing.
Consumers add settings and values by extending `Setting` and `Value`.

```alloy
module config

abstract sig Setting {}
abstract sig Value {}

sig Configuration {
  required: set Setting,
  supplied: set Setting,
  given: Setting -> lone Value
}

pred valid[c: Configuration] { c.required in c.supplied }

-- CONF-001
fact givesOnlyWhenValid {
  all c: Configuration | valid[c] implies c.given.Value = c.supplied else no c.given
}

-- CONF-002
assert validGivesEveryRequired { all c: Configuration | valid[c] implies c.required in c.given.Value }
check validGivesEveryRequired for 4

run someValid { some c: Configuration | valid[c] and some c.required } for 4
run someInvalid { some c: Configuration | not valid[c] } for 4
```
````

### features/tenancy/settings.md

````markdown
---
title: Tenancy settings
---

# Tenancy: which resolution mode does a process start with?

Tenancy contributes one required setting whose value is a resolution mode, and takes one mode as given. It opens
`config` and constrains its `required` and `given` fields for that setting only.

```alloy
module features/tenancy/settings
open config

one sig ModeSetting extends Setting {}
abstract sig ResolutionMode extends Value {}
one sig HostMode, StaticMode extends ResolutionMode {}

-- TEN-001
fact modeIsRequired { all c: Configuration | ModeSetting in c.required }
-- TEN-002
fact modeValues { all c: Configuration | c.given[ModeSetting] in ResolutionMode }

fun mode[c: Configuration]: lone ResolutionMode { c.given[ModeSetting] & ResolutionMode }
pred hasMode[c: Configuration] { one mode[c] }

run staticMode { some c: Configuration | mode[c] = StaticMode } for 4
```
````

### features/signin/settings.md

````markdown
---
title: Sign-in settings
---

# Sign-in: how long does a session last?

Sign-in contributes an optional setting whose value is a duration, and takes a lifetime as given when it is supplied.
It opens `config` and constrains its `given` field for that setting only.

```alloy
module features/signin/settings
open config

one sig LifetimeSetting extends Setting {}
sig Duration extends Value {}

-- SIGN-001
fact lifetimeValues { all c: Configuration | c.given[LifetimeSetting] in Duration }

fun lifetime[c: Configuration]: lone Duration { c.given[LifetimeSetting] & Duration }
pred hasLifetime[c: Configuration] { one lifetime[c] }

run someLifetime { some c: Configuration | some lifetime[c] } for 4
```
````

### system/start.md

````markdown
---
title: Process start
---

# Process start: does each feature get what it takes as given?

Each bridge claim assumes a valid configuration and concludes one consumer's need. The scope leaves room for both
resolution modes and the durations together, since every consumer's values share the scope of `Value`.

```alloy
module system/start
open config
open features/tenancy/settings
open features/signin/settings

-- SYS-001
assert startGivesMode { all c: Configuration | valid[c] implies hasMode[c] }
check startGivesMode for 3 but 2 Configuration, 5 Value

-- SYS-002
assert startGivesLifetime {
  all c: Configuration | valid[c] and LifetimeSetting in c.supplied implies hasLifetime[c]
}
check startGivesLifetime for 3 but 2 Configuration, 5 Value

run bothGiven { some c: Configuration | valid[c] and mode[c] = StaticMode and some lifetime[c] }
  for 3 but 2 Configuration, 5 Value
```
````

Removing TEN-001 breaks SYS-001, and letting the lifetime setting take a value that is not a duration breaks SYS-002,
while each consumer's own witness still passes.
