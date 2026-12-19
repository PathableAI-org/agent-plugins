---
name: spec-writing
description: Use when writing, changing or reviewing a feature spec that defines its claims formally before development (claims, glossary terms, an Alloy domain model, evidence tables for ordering rules, a Quint behaviour model, rules and limits in literate Markdown), or when deciding which part of a spec or which tool a claim belongs in. The style guide for specs.
---

# Writing a spec

A spec is a set of Markdown files that formally define a feature's claims before development starts. The tools check
the plan itself, so a broken invariant shows a hole in the plan before any code exists. The code, its types included,
is derived from the spec, never the other way round.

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
| Run over time | What stays true across one run? | Temporal Alloy beside the evidence table | Alloy | A claim about one run over time |
| Behaviour model | What happens when actors act at once? | Literate Quint: state, actions, invariants | Quint | A claim names two actors whose steps can interleave |
| Decision tables | Which outcome does each case give? | Literate Alloy: the table as a fact, checked for one outcome per case and for intent | Alloy | A computation over a few inputs, each with a few values |
| Rules | What does each calculation return? | Properties in plain words and a table of named examples | Review; property tests later | A pure calculation or validation |
| Limits | What is left out, and how big were the checks? | Short list | Review | Always |

Each feature has a folder with a `README.md` (scope, actors, the claim map and limits) and only the files that are its
own. Things many features rely on, such as the core domain, the request pipeline and shared components, are written
once as shared models and opened or imported, never copied. The claim map is the index: it links each claim to the
requirement or operations expectation it serves and the file that holds it. The spec cites requirements and
operations expectations; neither cites the spec, as the boundary test's one-way reference rule says. Cite requirements in the
ID format the planning file's `## Requirements` section names, or as `## Specs` says when there is no such section, and
operations expectations in the format its `## Operations` section names. Cite only what is merged to the default
branch.

Sort each claim with [the boundary test](../requirement-writing/SKILL.md#the-boundary-test) in `requirement-writing`.
A claim the test sends to a requirement or operations expectation, with none accepted behind it, is a missing one:
raise it with the person (`write-requirement`, `write-operations-expectation`). A design claim gives its reason, and
the person decides each visible one ([design claims](claims.md#design-claims)). A claim that contradicts an accepted
requirement or operations expectation is a stop point: the requirement or expectation changes first, or in the same
pull request. A spec never merges in disagreement with either.

[layout.md](layout.md) has the layout for a project of any size and the paths the tools need. [example.md](example.md)
is a complete small spec, one feature folder and the shared pipeline, to copy from.

## Sort each claim by shape

Write the claim first, then pick its part by shape. A sentence that fits two shapes is two claims.

| Shape | Sounds like | Part |
| --- | --- | --- |
| Structure of data | "every booking's holder is a member of the room's team" | Domain model (Alloy) |
| Order in one flow | "no request reaches a handler without a session" | Pipelines (evidence table) |
| One run over time | "after a failure nothing more is established" | Run over time (temporal Alloy) |
| One computation | "a slot lasts at most 4 hours" | Rules (properties and examples), or a decision table when every input has a few values |
| Several actors | "two members booking at once never both succeed" | Behaviour model (Quint) |

A structure claim that only holds because operations are careful, rather than because the stored data enforces it, is
also a several-actors claim: write it in both parts. [claims.md](claims.md) has the claim format and worked splits, and
[decision-tables.md](decision-tables.md) the decision-table pattern.

**The interleaving test.** Before a claim goes in the behaviour model, ask: could a different ordering of the same
steps, by actors acting at once, break it? The behaviour model holds only the claims where the answer is yes. A claim
where the answer is no stays out of it: it goes to the part its other shape names, or, when it has none, it is a rule
for the code, stated in the rules file. When a behaviour-model check holds by construction, move its claim out the same
way; adding state to the model so that a planted bug can break the check is the wrong fix.

### Temporal Alloy or Quint

Ask who chooses the order of steps. When the design fixes it, as in a pipeline that moves between states in a defined
sequence, the claim goes in Alloy: an order claim in the evidence table, which has no step bound, and a claim about one
run over time in a temporal Alloy model beside it ([evidence-tables.md](evidence-tables.md#one-run-over-time)). When
the participants choose it, as in a protocol whose actions happen in almost any order, the claim goes in Quint if it
passes the interleaving test. A pipeline that runs beside another actor, such as a reload while requests are served, is
a several-actors claim.

## Writing rules

### Claims

- **One claim, one sentence, one shape.** Use "every", "never" or "always".
- **Rule patterns.** Review each claim against the checks in [rule-writing](../rule-writing/pairs.md). A claim keeps
  "every", "never" or "always" in place of that skill's rule keywords, and check 7 does not apply to those three words.
- **Name what a violation looks like.** "Two active bookings for one room overlap" is checkable. "Bookings are
  consistent" is not.
- **Use glossary words only,** or the stage, evidence and handler names the evidence table defines. No database
  tables, endpoints, libraries or frameworks. The claim must survive a change of stack.
- **State intent.** A claim must be able to fail if the design is wrong. "Outcome X exactly when <the table's rows>" is
  the design read aloud, not a claim.
- **One place for the sentence: the claim map.** Model, table and rules files cite the ID and explain the encoding.
- **IDs are stable from merge.** Before merge, renumber without leaving a gap. After it, never reuse an ID: a retired
  claim moves to the Retired claims table ([claims.md](claims.md#retired-claims)).
- **Claims before models.** A model is written only for claims the person has accepted.

### Models

- **One question per model,** with the fewest variables that can still get it wrong.
- **Domain names only,** the same as the glossary and the claims.
- **Facts are what stored data enforces; assertions are what must follow.** Every Alloy fact maps to a constraint the
  database will hold, or to a named operation that keeps it.
- **Every collaborator is a choice:** "payment succeeds or fails", never a stub that always succeeds.
- **Show reachability, then break it on purpose.** Each model has a witness for every outcome that matters, and
  `spec-check` plants a bug for each check to catch.
- **Cite the claim ID** in a comment beside the fact, assertion, invariant or property that holds it.
- **Givens and gives.** Every model states what it takes as given and what it gives. A validating step says what it
  hands on to later steps, not only when its input is accepted.

### Pipelines

Write "x before y" as evidence: y needs something only x can give. Each stage needs one piece of evidence and gives one;
each handler accepts one. [evidence-tables.md](evidence-tables.md) has the format and when to check a table in Alloy.

### No history

A spec says what the plan is and why it is right, in the present tense. It never says when, by whom or in what order
something was decided, what a claim used to say, or what a check run showed. Test each sentence: would it still be true,
and still be needed, if the spec had been written this way from the start? A Retired claims table
([claims.md](claims.md#retired-claims)) is the one exception to this test.

- **Give the reason beside the thing it explains,** in one sentence next to the table row, fact, action or rule, such as
  "checking the slot and storing the booking are one step, so two requests cannot both find a slot free".
- **A counterexample that forced a choice** stays as a witness or named example of the settled outcome, checked on
  every run, never as the story of the trace.
- **Who chose, when, and the alternatives** go in the pull request body under Decisions; planted bugs and check results
  under Evidence. CI reruns the checks, but nothing reruns a planted bug, so a list in the spec goes stale.
- **A gap between the spec and the code or the requirements** becomes an issue that cites the spec. The spec never
  cites an issue.
- **Later work** is "not modelled" under Limits; the plan for it lives in issues.

### Independence from development

- The spec describes the system to be built, not the one that exists.
- The spec never names a test seam, as `pathable-engineering:plan-verification`'s `test-seams.md` reference defines it
  and says. Behaviour that only a test seam exposes is outside the spec's scope; Limits lists it as "not modelled" in
  contract words, without the seam's route, switch or name.
- The spec holds no implementation code, not even type definitions. [from-spec-to-code.md](from-spec-to-code.md) says
  what each spec element becomes in code.
- When code and spec disagree, decide which is wrong before changing either. A plan change updates the spec first.

## Meaningful checks

The goal is a spec that encodes everything that must be true of the system, and nothing else.

- **Complete.** Every accepted claim is encoded in a model, a decision table, a rule or an evidence table, or is listed
  under Limits with the reason it isn't yet. A claim held only in prose, when its shape has a tool, is a gap. A
  computation claim a rules file holds as properties and named examples is held, not a gap.
- **Every check earns its place.** Each invariant, assertion, property, observation, witness `run` and scenario test
  cites the claim it holds, or the outcome it shows is reachable. A check that cites nothing is deleted, not tagged.
- **No check restates the model.** An invariant that repeats an action's guard, a fact that repeats its assertion, an
  assertion that regroups a decision table's rows, or a test that replays the model's own steps and asserts what they
  just did proves nothing. The claim must be able to fail if the design is wrong. A restating check is rewritten as an
  intent claim or deleted, never moved to Limits; when review offers a stronger wording, the person sees it as an
  option.
- **A scenario test is a named example,** such as "the two-request race ends with one booking". Write one when a reader
  would question the outcome, or to keep the counterexample behind a design choice checked, not to exercise every
  action.
- **Constants are chosen, not arbitrary.** A runnable model fixes its constants to the smallest values at which every
  bug `spec-check` plants for its claims is caught, the bugs planted from the requirement text included (two requests
  for a race, two tenants for isolation), and its header says why. A time bound of 1 step never shows a lifetime being
  renewed or extended.
  A parameterised model is a library and is only run through a model that instantiates it.
- **Observations show outcomes that matter,** such as "a booking was stored" or "a session expired". One per outcome a
  claim depends on, not one per action.
- **Every check can fail.** `spec-check` plants a bug for each claim-bearing check; the checker's report and the pull
  request body say which check caught it.

## File format

[file-format.md](file-format.md) covers literate Alloy and literate Quint. Every spec file is Markdown and uses one
tool.

## Review checklist

- [ ] Every claim is one sentence with one shape, uses glossary words only and says what a violation looks like.
- [ ] Every claim states intent and could fail if the design were wrong; none contradicts a requirement or operations
      expectation it cites.
- [ ] Every design claim has its reason beside the check that holds it. Every claim marked `design`, and anything
      Limits or a rule calls a design choice, passes [the boundary test](claims.md#design-claims) with nobody in its
      first two rows to tell, or is marked `design, visible` with a reason that says why it is not promised.
- [ ] Every claim in the map is held by a file, and every fact, assertion, invariant and property cites a claim.
- [ ] Each claim's sentence is written only in the claim map; other files cite its ID.
- [ ] Every domain noun in a claim is in the glossary, or is a stage, evidence or handler name the evidence table
      defines.
- [ ] Every Alloy fact maps to a database constraint or a named operation that keeps it.
- [ ] Every ordering rule is an evidence table, and each piece of evidence has exactly one stage that gives it.
- [ ] Every claim about one run over time is in a temporal Alloy model beside its evidence table, and Limits gives
      its step bound.
- [ ] Every claim a behaviour model holds passes [the interleaving test](#sort-each-claim-by-shape).
- [ ] Each model has a witness for every outcome that matters.
- [ ] Each decision table has a check that every case has exactly one outcome.
- [ ] Every accepted claim is encoded or listed under Limits; no check cites nothing; no check restates the model.
- [ ] Each runnable model's constants follow the constants rule under [Meaningful checks](#meaningful-checks), with the
      reason stated. Review judges the sizes and the reason; whether every planted bug is caught is the checker's
      report.
- [ ] Shared things (domain, pipeline, components) are written once and opened or imported, never copied, and the
      composition file and modelling devices follow [layout.md](layout.md#composition-file) and its
      [shared models](layout.md#shared-models) rules.
- [ ] The spec holds no history: each reason sits beside what it explains, in the present tense, and no file holds
      decisions, traces, planted bugs, check results, a claim's earlier wording, issue links or plans for later. A row
      of a Retired claims table is not history.
- [ ] Limits list what is out of scope and the sizes the checks used, and say which results were sampled.
- [ ] Nothing in the spec is implementation code or names a table, endpoint, library, framework or test seam.
