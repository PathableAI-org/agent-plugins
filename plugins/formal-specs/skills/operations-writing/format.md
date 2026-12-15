# Format

An expectation uses the requirement format in `formal-specs:requirement-writing`, with the differences below. One
Markdown file per expectation, named by its ID, under the root the planning file's `## Operations` section names. Use
the repository's template when that section names one.

## Frontmatter

```yaml
---
id: OPS-001
area: Diagnosis
serves:
  - REQ-BOOK-002
dependencies:
  - OPS-003
---
```

- **id**: in the format the planning file names, typically a prefix, an `OPS` token and a three-digit number. IDs
  follow the ID rules in `formal-specs:requirement-writing`, applied to the active and retired expectations.
- **area**: one area the planning file allows ([Areas](SKILL.md#areas)). It replaces a requirement's
  `classifications`.
- **serves**: the requirement IDs the expectation supports, or left out for a cross-cutting need
  ([Serves](SKILL.md#serves)).
- **dependencies**: hard prerequisites among expectations only, as for requirements. A requirement it supports goes
  under `serves`, not here.

## Sections

The requirement sections apply, with these differences.

| Section | Difference from a requirement |
| --- | --- |
| Description | Names the operator, on-call or developer who relies on it, not a user |
| Acceptance criteria | Operator outcomes: what they tell apart, see or do, with no signal names |
| Limits | Optional. Each named value a criterion uses, such as "Rollback time: 15 minutes" |
| Verification Plan | The categories under [Verification](SKILL.md#verification) |

Title, Rationale and Open questions are as for a requirement.

## Sources

Every expectation has a Sources section that says where the need comes from, attributed.

- Regulations, research, client discovery, contracts and internal product decisions are legitimate sources. Naming the
  regulation may be enough; don't demand section citations or legal interpretation.
- Tell apart a direct regulatory duty, a product decision informed by a regulation and a client practice.
- Link repository sources with relative links and external sources with full URLs, and name the section or decision.
- If a source can't be reached, keep its attribution and say what limits access. Supplied material can still support a
  draft.
- The never-invent and confidentiality rules in `formal-specs:requirement-writing`'s sources apply.
