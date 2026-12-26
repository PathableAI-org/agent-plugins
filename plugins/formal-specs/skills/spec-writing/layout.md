# Layout

Read when placing a spec's files or changing how they are laid out. Shared by the `spec-writing` and `write-spec`
skills.

The planning file's `## Specs` section names the spec root. Everything below is relative to it.

## Kinds of file

A spec has five kinds of file:

| Kind | What it says | In the trees below |
| --- | --- | --- |
| Object | What exists and which states are legal | `domain/` |
| Mechanism | A shared model that consumers contribute to: its extension points and the claims over every contribution | `pipeline.md`, `startup/configuration.md`, `request/environment.md` |
| Feature | What one feature decides or does | `features/booking/` |
| Composition | Claims over several features' files inside one kind of run | `composition.md`, `request/composition.md` |
| Boundary | That one phase's result builds the next phase's environment | `system/` |

Objects and mechanisms are **shared models**. [producers.md](producers.md) says how a mechanism, its consumers, a
phase's environment and result, and a boundary are written.

**No consumer in a shared model.** A shared model names no feature and no consumer: it reads and checks with only the
files it opens. A consumer is named only in a design reason, and the rule beside that reason reads without following
it. A pipeline's stage and handler rows are the content of its evidence table ([Pipelines](#pipelines)), not named
consumers. To place a fact, ask whether it would still be true if the feature did not exist: a fact that would is the
shared model's, and a fact that would not is the feature's.

## Shapes

A project has one of three shapes. The first two hold one **kind of run**, such as a request; a second kind, such as a
process start, brings the third.

**Small project, or the first feature.** One feature folder holds everything but the pipeline, as in
[example.md](example.md). The pipeline sits at the spec root from the first feature that adds a row to it
([Pipelines](#pipelines)). Move a domain or behaviour model out to the shared level the first time a second feature
needs it, not before, in its own pull request ([Moving a model to the shared level](#moving-a-model-to-the-shared-level)).

**Larger project.** Shared models sit at the spec root, grouped by what they describe. Feature folders hold only what
is theirs. What every run assumes stays implicit.

```text
<spec root>/
  README.md            the index: each shared model and feature folder, one line each
  domain/              Alloy: the persistent state, split by concept
    tenancy.md         tenants, users, membership
    scheduling.md      opens domain/tenancy
  pipeline.md          Alloy: the evidence table every request passes through
  composition.md       Alloy: claims over several features' files
  components/          Quint: one behaviour model per component, composed by import
    cache.md
    session.md         imports components/cache
    server.md          imports components/session
  features/
    booking/
      README.md        claim map, visible outcomes and limits for this feature
      rules.md         properties and named examples
      booking.md       only a model no other feature needs
```

**More than one kind of run.** Each kind of run is a [phase](#phases) with a folder of its own.

```text
<spec root>/
  README.md            the index, and the claim map for the boundaries
  startup/             a phase: each process start
    README.md          the kind of run; environment (here "none"), subject and result, one line each; claim map; limits
    configuration.md   the subject; features contribute their settings to it
    pipeline.md        the evidence table for this kind of run
    result.md          what a completed run gives
  request/             a phase: each request
    README.md
    environment.md     what every run assumes; features contribute to it
    request.md         the subject
    pipeline.md
    result.md
    composition.md     claims over several features' files inside this phase
  system/
    startup_request.md the boundary: startup's result builds request's environment
  domain/              object models that are no phase's subject or environment
  components/
  features/
    booking/
      README.md
      settings.md      its contribution to startup's subject; opens startup only
      environment.md   its contribution to request's environment; opens request only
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
- **One table per kind of run.** The pipeline's evidence table covers every entry point of its kind of run, as
  [Pipelines](#pipelines) says. A feature adds rows to it, in the same pull request as the feature's spec, and the
  whole table is checked again.
- **Composition is explicit.** Each behaviour model's header says which models it imports and what it assumes of them,
  and what it guarantees to its importers. Review holds the two sides to each other.
- **Feature files name what they set.** A feature file that opens a shared model states in prose, beside the `open`,
  which fields of the shared model its decision table constrains.
- **Grow by splitting, not by nesting deeper.** When a shared file answers two questions, split it in two at the same
  level. Folders more than two levels below the spec root are a sign that the grouping is wrong.

## Phases

A **phase** is one kind of run. Its **subject** and **environment** go in, and a failure or its **result** comes out:
`Subject -> Reader Environment (Either Failure Result)`.

| Part | Meaning | File |
| --- | --- | --- |
| Environment | What every run assumes, fixed for all runs and never checked by one | `environment.md` |
| Subject | The raw input of one run, invalid states included | An object or mechanism file |
| Pipeline | The stages from the subject to the result | `pipeline.md` ([Pipelines](#pipelines)) |
| Result | What a completed run gives, in this phase's own words | `result.md` |

The same data is a subject in one phase and environment in the next: a process start checks the settings, and a
request assumes the values they gave. [producers.md](producers.md#environment) says how each part is written.

- **The dependency rule.** No phase opens another phase's files, directly or through another file. A feature file opens
  at most one phase, so a feature that touches two phases has one file for each. Only a boundary opens two.
- **A phase may have no environment.** A phase that assumes nothing, such as a first phase, has no `environment.md`,
  and its README's environment line says "none".
- **Features stay whole.** A feature keeps its own folder and contributes to each phase it touches; it is never split
  across phase folders.
- **Models of no phase.** A shared model that is no phase's subject or environment, such as tenants, stays in
  `domain/`, and any phase may open it. It opens no phase.
- **A new kind of run is a new phase.** Stages that run on another schedule, such as once per process instead of once
  per request, go in a phase of their own, never in the existing table. Evidence that a stage establishes for later
  stages of the same run is a row of that run's table, never a new phase.
- **When the folders appear.** Phase folders appear with the second kind of run. The files of the first kind move into a
  phase folder in a refactor pull request of its own, before the pull request that adds the second. A project with two
  kinds of run and no phase folders moves both the same way before its next feature. The move adds, changes and removes
  no claim, as [Moving a model to the shared level](#moving-a-model-to-the-shared-level) says.

### Boundaries

`system/` holds one boundary for each hand-over between phases, named for the two (`system/<a>_<b>.md`), and no other
file. A boundary opens one phase's result, the next phase's environment and the feature files that contribute to either,
and proves that the result builds the environment ([producers.md](producers.md#boundary)). A claim that spans both
phases goes there too, and the boundary opens the other files of the two phases that it names. Each feature that
contributes to either side adds its files and its part of the mapping to the boundary in the feature's own pull request.
The boundaries' claims take a claim-ID area of their own, in the ID format the planning file's `## Specs` section names,
and their claim map is a section of the root README.

The pull request that adds the second phase adds the boundary, with the result and environment files it opens. When
both kinds of run exist before the phase folders do, a pull request of its own adds them, after the move and before the
next feature.

### Splitting a model that belongs to two phases

A shared model that holds one phase's subject and another's environment is split into a file for each side: the data
with its invalid states, and what the next phase assumes. The split is a pull request of its own, before any move into
phase folders, and both files stay at the level the model had. A claim that the first side gives what the second assumes
goes in the composition file, which the split adds when the project has none, until the phases exist, and then in their
boundary. A claim whose meaning it changes is
retired as [claims.md](claims.md#retiring-a-claim) says.

## Pipelines

Each kind of run has one pipeline: one file with one evidence table ([evidence-tables.md](evidence-tables.md)), and
every entry point of that kind of run is reviewed against that table. The file sits at the spec root while the project
has one kind of run, and in its phase's folder after that.

The file names the run's subject, which is the table's root evidence, and its result, which is the table's last
evidence.

## Composition files

A project with more than one feature has a composition file for each kind of run: `composition.md` at the spec root,
or in the phase's folder once there are phases. It is literate Alloy that opens the shared models and the feature files
of that one kind of run, and holds:

- every claim that names the outcomes of more than one feature;
- every claim that a value one feature's file or a mechanism gives is one that another feature takes as given, inside
  the same kind of run;
- every claim about the whole set contributed to a mechanism, such as which settings exist. No feature file and no
  mechanism holds such a claim.

Such a claim goes in a composition file, never in a feature folder. Composition claims take a claim-ID area of their
own, in the ID format the planning file's `## Specs` section names, and their claim map is a section of the README
beside the file. Each claim a composition file holds has a check and a witness like any other.

**Explicit scopes.** Every command in a composition file or a boundary gives an explicit scope for each signature its
consumers extend (`for 3 but 2 Setting, 4 Value`), large enough for every consumer's atoms at once. All consumers'
contributions share that signature's one scope, so a witness that passes in each consumer's file can fail in the
composition at a smaller scope.

A project with one feature has no composition file unless a [split](#splitting-a-model-that-belongs-to-two-phases) adds
it; otherwise add the first with the second feature. Each new feature adds its
files to the `open` lines of the composition file of each kind of run it takes part in, in the feature's own pull
request. Quint behaviour models compose by import, as [Rules](#rules) says, and have no composition file or boundary.

## Moving a model to the shared level

A concept that a sibling feature's file declares moves to a shared model in a refactor pull request of its own, merged
before the pull request of the feature that needs it. The refactor pull request adds, changes and removes no claim, and
every check and witness gives the same result before and after it. Claims the moved model holds move with it to the
shared claim map, with their IDs and sentences unchanged; only the file that holds each one changes. A feature spec never copies a sibling's signature,
enum or evidence row, including to stay inside its size budget.

A moved claim that also needs a new meaning changes in two steps. The refactor pull request moves it with its ID and
sentence unchanged. A later step, a commit in the feature's pull request or a pull request of its own, retires that
ID and gives the new meaning a new ID, as [claims.md](claims.md#retiring-a-claim) says.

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
  path, so the file runs. No other file opens it, since `open` resolves a name to the path it spells. Every file that
  another file opens, including each feature's files that a composition file or a boundary opens, sits on a path with no
  `-`.
- **Quint.** Write every `lmt` label as a path from the spec root (`quint components/session.qnt +=`) and always run
  `lmt` from the spec root, since it writes paths relative to the folder it runs in. Imports then use paths between the
  generated files (`import cache.* from "./cache"`).
- A model with parameters that other models instantiate stays a library: it declares no state of its own to run. Only
  the model that instantiates it, with chosen constants, is run. See [the checks](SKILL.md#meaningful-checks).
