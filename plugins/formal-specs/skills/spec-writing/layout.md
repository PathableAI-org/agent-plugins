# Layout

A spec has two kinds of files: **shared models**, which describe things many features rely on, and **feature
folders**, which say what one feature claims and how it uses the shared models. The planning file's `## Specs` section
names the spec root. Everything below is relative to it.

## Shapes

**Small project, or the first feature.** One feature folder holds everything but the pipeline, as in
[example.md](example.md). There is only ever one pipeline, so it sits at the spec root from the first feature. Move a
domain or behaviour model out to the shared level the first time a second feature needs it, not before.

**Larger project.** Shared models sit at the spec root, grouped by what they describe. Feature folders hold only what
is theirs.

```text
<spec root>/
  README.md            the index: each shared model and feature folder, one line each
  domain/              Alloy: the persistent state, split by concept
    tenancy.md         tenants, users, membership
    scheduling.md      opens domain/tenancy
  pipeline.md          Alloy: the one evidence table every request or job passes through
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
- **Grow by splitting, not by nesting deeper.** When a shared file answers two questions, split it in two at the same
  level. Folders more than two levels below the spec root are a sign that the grouping is wrong.

## Paths for the tools

- **Alloy.** A file that opens another names it by path from the spec root (`open domain/tenancy`), and every file
  declares its own path as its module name (`module domain/scheduling`). Alloy then finds `domain/tenancy.md`, a
  literate file, without any `.als` copy.
- **Quint.** Write every `lmt` label as a path from the spec root (`quint components/session.qnt +=`) and always run
  `lmt` from the spec root, since it writes paths relative to the folder it runs in. Imports then use paths between the
  generated files (`import cache.* from "./cache"`).
- A model with parameters that other models instantiate stays a library: it declares no state of its own to run. Only
  the model that instantiates it, with chosen constants, is run. See [the checks](SKILL.md#meaningful-checks).
