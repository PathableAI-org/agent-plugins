# Planning file

Read when reading or writing a repository's planning file. Shared by the `grilling`, `domain-modeling` and `to-epic`
skills.

Each repository that uses the planning skills (`grilling`, `grill-me`, `grill-with-docs` and `domain-modeling`,
`write-requirement` and `write-operations-expectation` from the `requirements` plugin, and `write-spec` from the
`formal-specs` plugin) keeps one planning file at `.agents/planning.md`. It holds everything specific to the repository:
which plans it makes, the documents that own each decision, where terms and decisions are recorded, and what happens
after a plan is settled. The skills hold the method.

The file is Markdown. The skills look sections up by their `##` heading, so keep the headings below exactly. A section
the repository does not need is left out. Every file it links is read by agents, so point it at guidance written for
agents where the repository has it. Links are relative to `.agents/`.

## Sections

| Heading | Required | What it holds |
| --- | --- | --- |
| `## Plans` | No | One `###` subsection per kind of plan the repository seeds its own way, named after the kind: `### Requirement`, `### Operations expectation`, `### Spec`, `### Delivery` or `### Milestone` ([Kinds of plan](#kinds-of-plan)), or another plan the repository makes. Each is an ordered list of design-tree branches, in dependency order: a bold branch name, what to settle, and the documents to read before recommending. Name the verification branch and the template or document that defines its fields. A subsection may add lines that apply to that kind of plan only, such as what to keep out of it |
| `## Seeding from an issue` | No | What to read, and what to treat as fixed or as seed, when the person names an issue to grill |
| `## After grilling` | No | For each kind of plan, the skill, command or workflow the person runs next, when it differs from the kind's default. `grilling` points the person there at its end; it files nothing itself |
| `## Vocabulary` | Yes, for `domain-modeling` | Where terms already live besides `GLOSSARY.md` (agent guidance, requirements, naming conventions, the code), which of them own naming rules, and one example of the kind of conflict to surface |
| `## Cross-checks` | No | What to compare when the person says how something works, and which side is right when they disagree |
| `## Edge cases` | No | The kind of concrete scenarios that probe this repository's concepts |
| `## Decisions` | Yes, for `domain-modeling` | The owner of each kind of decision: product behaviour, principles, design, process and tooling, one delivery's choice. Say for each whether the agent edits it directly once the person says yes, or proposes it through another skill or workflow |
| `## Glossary writes` | No | `propose` (the default: show each entry and write it only when the person says yes) or `direct` (write each entry as it settles and tell the person) |
| `## Issues` | No, for `to-epic`, `to-tickets`, `to-milestone` and `epic-milestone` | What the repository adds to the shared [issue rules](../to-epic/issue-rules.md): the labels each skill applies and when (none by default); the risk-tier document and which tiers need numbered claims (no tiers by default); the evidence-channel document for seams, when it is not the profile's `docs.evidence-channels`; the layers a vertical slice cuts through; each template addition, as [Template additions](../to-epic/issue-rules.md#template-additions) says; and extra wording rules. The plugin's default Delivery and Milestone trees follow the epic and milestone templates; add a `### Delivery` or `### Milestone` plan under `## Plans` only to seed them differently |
| `## Requirements` | No, for `write-requirement` | The requirements root and how areas are grouped; the retired folder and any folders to skip during discovery; the ID format and the area tokens already allocated; the template; the allowed classifications; where evidence that cites a requirement lives, how it cites an ID and the addendum with its tool's rules; confidentiality rules beyond the default; and extra rules, such as tooling the repository has decided against. A `### Requirement` plan under `## Plans` replaces the default tree for a requirement. The `requirements` plugin's `requirement-writing` skill says what a requirement holds |
| `## Operations` | No, for `write-operations-expectation` | The operations root and how areas are grouped; the retired folder; the ID format; the areas in use; the template; and extra rules. An `### Operations expectation` plan under `## Plans` replaces the default tree for one. The `requirements` plugin's `operations-writing` skill says what an operations expectation holds |
| `## Test seams` | No, before adding a test seam | Where the repository lists its open test seams with their removal conditions, and any containment that keeps them unreachable in production. [test-seams.md](../plan-verification/test-seams.md) holds the rules |
| `## Specs` | No, for `write-spec` | Where a feature's spec files go and how they are grouped; where accepted requirements live, unless a `## Requirements` section says so, and whether they may link to specs; which glossary claims use (default: `GLOSSARY.md`); the claim ID format; the commands that run Alloy, `lmt` and Quint here, if the repository wraps them; and which modelling tools are in use. A `### Spec` plan under `## Plans` replaces the default tree for a spec. The `formal-specs` plugin's `spec-writing` skill says what a spec holds |
| `## Tests` | No, for a repository with a `## Specs` section | Where the tests live, by kind; how each kind of test, and a type or constraint, cites a claim ID; how a pending claim is marked, with or without tests; where accepted gaps are recorded, beside the tests; and, once no automated test cites a requirement or operations expectation, the line `Tests have moved over to the spec.`, after which such a citation fails instead of being reported. The `requirements` plugin's `claim-coverage` skill holds the rules |
| `## Extra rules` | No | Rules every planning skill follows in this repository, such as a constitution that wins over everything else |

## Kinds of plan

A grilling session works toward one kind of plan. The plugin defines five, each in a file under
[kinds/](kinds/) that says what the kind settles, what it treats as fixed, what it never decides, its default design
tree and its default next step: [requirement](kinds/requirement.md),
[operations expectation](kinds/operations-expectation.md), [spec](kinds/spec.md), [delivery](kinds/delivery.md) and
[milestone](kinds/milestone.md).

A repository overrides a kind in two places only:

- **Its tree**: a `## Plans` subsection named after the kind replaces the default tree.
- **Its next step**: an entry in `## After grilling` replaces the default next step.

What a kind settles, treats as fixed and never decides does not change per repository, apart from the conditions on
whether the repository keeps specs, requirements and operations expectations. Those tests, and what happens to a
decision whose owner the repository does not keep, follow [Sorting and parking](SKILL.md#sorting-and-parking). A
`## Plans` subsection for any other plan seeds a session the person starts as "another plan".

## Example

```markdown
# Planning

## Plans

### Delivery

1. **Outcome**: the capability the delivery gives. Everything else depends on it.
2. **Scope** and **Out of scope**. Read [the delivery guide](../docs/delivery.md).
3. **Dependencies**: what blocks starting, kept apart from what blocks release.
4. **Risk**: recommend a value from [the risk tiers](git-workflow.md#risk-tiers); the maintainer sets it.
5. **Verification**: the seams that show the outcome, as the delivery issue template defines them.

**Completion evidence** follows from the earlier answers; confirm it last.

## After grilling

- Delivery: run `/pathable-engineering:to-epic`.

## Vocabulary

- Requirement wording under `docs/requirements/`.
- Example: "The requirements use 'session' for the signed-in session, but you seem to mean a coaching visit."

## Decisions

- Product behaviour: a new requirement, proposed through `requirements-author`.
- Process and tooling: [orchestration.md](orchestration.md), with the date.
- One delivery's choice: that delivery issue.

## Glossary writes

propose
```
