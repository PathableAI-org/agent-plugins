# Format

An expectation uses the requirement format in `requirements:requirement-writing`, with the differences below. One
Markdown file per expectation, named by its ID, in the folder the planning file gives its classification. Use the
classification's template when it names one.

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

- **id**: in the format the planning file gives the classification, typically a prefix, an `OPS` token and a three-digit
  number. IDs follow the ID rules in `requirements:requirement-writing`.
- **classifications**: left out when the file is in the classification's folder, which already says it.
- **area**: one area the planning file allows ([Areas](SKILL.md#areas)).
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
| Verification Plan | When it is on: the categories under [Verification](SKILL.md#verification) |

Title, Rationale and Open questions are as for a requirement.

## Sources

Every expectation has a Sources section that says where the need comes from, attributed.

- Regulations, research, client discovery, contracts and internal product decisions are legitimate sources. Naming the
  regulation may be enough; don't demand section citations or legal interpretation.
- Link repository sources with relative links and external sources with full URLs, and name the section or decision.
- If a source can't be reached, keep its attribution and say what limits access. Supplied material can still support a
  draft.
- The never-invent and confidentiality rules in `requirements:requirement-writing`'s sources apply.
