---
name: spec-writing
description: Use when writing, changing or reviewing a feature spec that defines its claims formally before development (claims, glossary terms, an Alloy domain model, evidence tables for ordering rules, a Quint behaviour model, rules and limits in literate Markdown), or when deciding which part of a spec or which tool a claim belongs in. The style guide for specs.
---

# Writing a spec

A spec is a set of Markdown files that formally define a feature's claims before development starts. Prose explains,
and fenced blocks hold what the tools check. The tools check the plan itself, so a broken invariant shows a hole in the
plan before any code exists. The code, its types included, is derived from the spec, never the other way round.

**The repository wins.** Read the `## Specs` section of the repository's planning file (`.agents/planning.md`, the
file the `grilling` skill reads) before writing anything. It says where specs live, where requirements live (unless a `## Requirements` section does), which
glossary claims use, the claim ID format, the check commands and which tools are in use. Use what it says. A part whose
tool the repository does not use is written in prose and listed under Limits. Without that section, ask the person where
the spec goes before writing a file.

For running the checks and reading their results, use `spec-check`. For whether a behaviour is worth a model at all,
use `design-models`. Language references: `alloy-lang` for Alloy, and `quint-lang` and `quint-modeling` (from
`quint-llm-kit`) for Quint.

## Parts of a spec

Every spec has claims, glossary terms and limits. The other parts appear only when a claim needs them, so a small
feature may have only claims and a rules file.

| Part | Question it answers | Form | Checked before code by | Include when |
| --- | --- | --- | --- | --- |
| Claims | What must always be true? | Numbered sentences, each with an ID, a shape and the file that holds it | Review | Always |
| Glossary | What do the words mean? | Term and one-line definition, in the repository's glossary | Review | Always |
| Domain model | What exists, how it relates and what is stored | Literate Alloy: signatures, facts, assertions | Alloy | Any stored data or permission rule |
| Pipelines | What must happen before what? | Evidence tables, with Alloy once the pipeline branches | Review, then Alloy | A request or job passes through stages |
| Behaviour model | What happens when actors act at once? | Literate Quint: state, actions, invariants | Quint | A claim names two actors whose steps can interleave |
| Rules | What does each calculation return? | Properties in plain words and a table of named examples | Review; property tests later | A pure calculation or validation |
| Limits | What is left out, and how big were the checks? | Short list | Review | Always |

Each feature has a folder with a `README.md` (scope, actors, the claim map, decisions and limits) and only the files
that are its own. Things many features rely on, such as the core domain, the request pipeline and shared components,
are written once as shared models and opened or imported, never copied. The claim map is the index: it links each claim
to the requirement it serves and the file that holds it. The spec cites requirements; requirements never link to the
spec, unless the planning file says otherwise. Cite requirements in the ID format the planning file's `## Requirements`
section names, or as `## Specs` says when there is no such section, and only requirements merged to the default branch.

A claim that a user, API client, operator or auditor would notice being broken is a requirement, not only a spec claim.
When a spec claim turns out to be one, and no accepted requirement states it, raise it with the person as a missing
requirement (`write-requirement`, when the `requirements` plugin is installed).

[layout.md](layout.md) has the layout for a project of any size and the paths the tools need. [example.md](example.md)
is a complete small spec, in one feature folder, to copy from.

## Sort each claim by shape

Write the claim first, then pick its part by shape. A sentence that fits two shapes is two claims.

| Shape | Sounds like | Part |
| --- | --- | --- |
| Structure of data | "every booking's holder is a member of the room's team" | Domain model (Alloy) |
| Order in one flow | "no request reaches a handler without a session" | Pipelines (evidence table) |
| One computation | "a slot lasts at most 4 hours" | Rules (properties and examples) |
| Several actors | "two members booking at once never both succeed" | Behaviour model (Quint) |

A structure claim that only holds because operations are careful, rather than because the stored data enforces it, is
also a several-actors claim: write it in both parts. [claims.md](claims.md) has the claim format and worked splits.

## Writing rules

### Claims

- **One claim, one sentence, one shape.** Use "every", "never" or "always".
- **Name what a violation looks like.** "Two active bookings for one room overlap" is checkable. "Bookings are
  consistent" is not.
- **Use glossary words only.** No tables, endpoints, libraries or frameworks. The claim must survive a change of stack.
- **Keep IDs stable.** Never reuse one. Retire a claim rather than reword it into a different claim.
- **Claims before models.** A model is written only for claims the person has accepted.

### Models

- **One question per model,** with the fewest variables that can still get it wrong.
- **Domain names only,** the same as the glossary and the claims.
- **Facts are what stored data enforces; assertions are what must follow.** Every Alloy fact maps to a constraint the
  database will hold, or to a named operation that keeps it.
- **Every collaborator is a choice:** "payment succeeds or fails", never a stub that always succeeds.
- **Show reachability, then break it on purpose.** Each model has a witness for every outcome that matters, and the
  spec records one planted bug that an invariant caught.
- **Cite the claim ID** in a comment beside the fact, assertion, invariant or property that holds it.

### Pipelines

Write "x before y" as evidence: y needs something only x can give. Each stage needs one piece of evidence and gives one;
each handler accepts one. [evidence-tables.md](evidence-tables.md) has the format and when to check a table in Alloy.

### Decisions

When a counterexample forces a design choice, the person makes it, and the spec records it in the README as a numbered
decision with the claim it protects and the trace that forced it, such as "D1. The availability check and the insert are
one atomic step (BOOK-001, from the two-request trace)".

### Independence from development

- The spec describes the system to be built, not the one that exists.
- The spec holds no implementation code, not even type definitions. [from-spec-to-code.md](from-spec-to-code.md) says
  what each spec element becomes in code.
- When code and spec disagree, decide which is wrong before changing either. A plan change updates the spec first.

## Meaningful checks

The goal is a spec that encodes everything that must be true of the system, and nothing else. It is not a coverage
target: a check counts only for what it says about a claim.

- **Complete.** Every accepted claim is encoded in a model, a rule or an evidence table, or is listed under Limits with
  the reason it isn't yet. A claim held only in prose, when its shape has a tool, is a gap.
- **Every check earns its place.** Each invariant, assertion, property, observation, witness `run` and scenario test
  cites the claim it holds, or the decision or outcome it shows is reachable. A check that cites nothing is deleted, not
  tagged.
- **No check restates the model.** An invariant that repeats an action's guard, a fact that repeats its assertion, or a
  test that replays the model's own steps and asserts what they just did proves nothing. The claim must be able to
  fail if the design is wrong.
- **A scenario test is a decision or a named example,** such as "the two-request race ends with one booking". Write one
  when a reader would question the outcome, not to exercise every action.
- **Constants are chosen, not arbitrary.** A runnable model fixes its constants to the smallest values that can still
  show the violation its claims rule out (two requests for a race, two tenants for isolation), and its header says why.
  A parameterised model is a library and is only run through a model that instantiates it.
- **Observations show outcomes that matter,** such as "a booking was stored" or "a session expired". One per outcome a
  claim depends on, not one per action.
- **Every check can fail.** The spec records one planted bug per claim that a check caught (`spec-check`).

## File format

[file-format.md](file-format.md) covers literate Alloy and literate Quint. In short: every spec file is Markdown, Alloy
files have a YAML header and `alloy` blocks, Quint blocks are labelled `quint <file>.qnt +=` and extracted with `lmt`,
and each file uses one tool. Files link to each other by claim ID.

## Review checklist

- [ ] Every claim is one sentence with one shape, uses glossary words only and says what a violation looks like.
- [ ] Every claim in the map is held by a file, and every fact, assertion, invariant and property cites a claim.
- [ ] Every domain noun in a claim is in the glossary.
- [ ] Every Alloy fact maps to a database constraint or a named operation that keeps it.
- [ ] Every ordering rule is an evidence table, and each piece of evidence has exactly one stage that gives it.
- [ ] A behaviour model exists only where two actors can interleave.
- [ ] Each model has a witness for every outcome that matters, and a planted bug it caught.
- [ ] Every accepted claim is encoded or listed under Limits; no check cites nothing; no check restates the model.
- [ ] Each runnable model's constants are the smallest that can show its claims' violations, with the reason stated.
- [ ] Shared things (domain, pipeline, components) are written once and opened or imported, never copied.
- [ ] Every decision a counterexample forced is recorded with its trace.
- [ ] Limits list what is out of scope and the sizes the checks used, and say which results were sampled.
- [ ] Nothing in the spec is implementation code or names a table, endpoint, library or framework.
