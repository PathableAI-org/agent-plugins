# Layout

A spec has two kinds of files: **shared models**, which describe things many features rely on, and **feature
folders**, which say what one feature claims and how it uses the shared models. The planning file's `## Specs` section
names the spec root. Everything below is relative to it.

## Shapes

**Small project, or the first feature.** One feature folder holds everything but the pipeline, as in
[example.md](example.md). There is only ever one pipeline, so it sits at the spec root from the first feature. Move a
domain or behaviour model out to the shared level the first time a second feature needs it, not before, in its own
pull request ([Moving a model to the shared level](#moving-a-model-to-the-shared-level)).

**Larger project.** Shared models sit at the spec root, grouped by what they describe. Feature folders hold only what
is theirs.

```text
<spec root>/
  README.md            the index: each shared model and feature folder, one line each
  domain/              Alloy: the persistent state, split by concept
    tenancy.md         tenants, users, membership
    scheduling.md      opens domain/tenancy
  pipeline.md          Alloy: the one evidence table every request or job passes through
  system.md            Alloy: the composition file; opens every feature's decision tables
  components/          Quint: one behaviour model per component, composed by import
    cache.md
    session.md         imports components/cache
    server.md          imports components/session
  features/
    booking/
      README.md        claim map and limits for this feature
      rules.md         properties and named examples
      booking.md       only a model no other feature needs
```

The folder names are examples. Use the repository's own grouping (by component, by protocol, by area) as long as one
thing is described in one place.

## Rules

- **One thing, one place.** A signature, an evidence row or a component's behaviour is written once. A feature that
  needs it opens or imports the shared file; it never copies it. Two copies drift, and then a check passes against the
  wrong one.
- **Shared models carry their own claims.** A shared model's claims live in its own claim map (a README beside it, or a
  section of the root README). A feature claim that depends on a shared claim cites it by ID.
- **Feature folders reference, never redefine.** A feature's claim map may point at a check in a shared file as the
  file that holds a claim, when the shared model already checks it.
- **One pipeline.** The evidence table covers every entry point of the system and sits at the spec root from the first
  feature. A feature adds rows to it, in the same pull request as the feature's spec, and the whole table is checked
  again.
- **Composition is explicit.** Each behaviour model's header says which models it imports and what it assumes of them,
  and what it guarantees to its importers. Review holds the two sides to each other.
- **Feature files name what they set.** A feature file that opens a shared model states in prose, beside the `open`,
  which fields of the shared model its decision table constrains.
- **Grow by splitting, not by nesting deeper.** When a shared file answers two questions, split it in two at the same
  level. Folders more than two levels below the spec root are a sign that the grouping is wrong.

## Composition file

A project with more than one feature has one composition file at the spec root (`system.md` in the tree above). It is literate Alloy that
opens every feature's decision tables and holds every claim that names the outcomes of more than one feature. A claim
that names another feature's outcomes goes in the composition file, never in a feature folder. The composition file's
claims take a claim-ID area of their own, in the ID format the planning file's `## Specs` section names, and its claim
map is a section of the root README. Each claim it holds has a check and a witness like any other.

A project with one feature has no composition file; add it with the second feature. Each new feature adds its decision
tables to the composition file's `open` lines in the feature's own pull request. Quint behaviour models compose by import, as [Rules](#rules) says, and have no composition file.

## Moving a model to the shared level

A concept that a sibling feature's file declares moves to a shared model in a refactor pull request of its own, merged
before the pull request of the feature that needs it. The refactor pull request adds, changes and removes no claim, and
every check and witness gives the same result before and after it. Claims the moved model holds move with it to the
shared claim map, with their IDs and sentences unchanged; only the file that holds each one changes. A feature spec never copies a sibling's signature,
enum or evidence row, including to stay inside its size budget.

## Shared models

- **Shared models carry witnesses.** Each shared Alloy model holds at least one `run` that shows its facts are
  satisfiable, checked on the shared file itself. Alloy runs only the commands of the file it is given, never those of
  a file it opens, so without its own `run` a shared model whose facts contradict each other makes every model that
  opens it vacuous without failing anywhere.
- **Modelling devices are predicates.** A constraint that only helps a check tell cases apart, such as "no two files
  hold the same value", is a predicate that the check assumes (`check x { device implies ... }`), never a fact in a
  shared model. Every model that opens a shared model inherits its facts, so a device written as a fact constrains
  every feature that opens the model, and a feature whose cases it rules out loses its witnesses.

## Paths for the tools

- **Alloy.** A file that opens another names it by path from the spec root (`open domain/tenancy`), and every file
  declares its own path as its module name (`module domain/scheduling`). Alloy then finds `domain/tenancy.md`, a
  literate file, without any `.als` copy.
- **Alloy module names.** An Alloy name holds no `-`. A file in a folder whose name has a `-` writes `_` in its module
  name instead (`module sign_in/limits` in `sign-in/limits.md`): Alloy matches only the name's depth against the file's
  path, so the file runs. No other file opens it, since `open` resolves a name to the path it spells. Every file that another file opens, including each feature's decision tables that the composition file opens,
  sits on a path with no `-`.
- **Quint.** Write every `lmt` label as a path from the spec root (`quint components/session.qnt +=`) and always run
  `lmt` from the spec root, since it writes paths relative to the folder it runs in. Imports then use paths between the
  generated files (`import cache.* from "./cache"`).
- A model with parameters that other models instantiate stays a library: it declares no state of its own to run. Only
  the model that instantiates it, with chosen constants, is run. See [the checks](SKILL.md#meaningful-checks).
