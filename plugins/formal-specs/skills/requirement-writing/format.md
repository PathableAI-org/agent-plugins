# Format

One Markdown file per requirement, named by its ID, in the area folder that owns the obligation. Use the repository's
template when the planning file names one; it may add sections to the ones below but not remove them.

## Frontmatter

Minimal YAML: the ID, its classifications and its hard prerequisites. Nothing Git already records (author, dates,
status).

```yaml
---
id: REQ-BOOK-002
classifications:
  - Functional
dependencies:
  - REQ-BOOK-001
---
```

**Classifications** describe the nature of the obligation, such as Functional, Security, Regulatory, Contractual or
Product. Use the values the planning file allows. A requirement may have several. Classification is not a source:
[sources.md](sources.md) says which requirements link their regulation.

**Dependencies** list only hard prerequisites: requirements that must hold for this one to make sense. Related
behaviour, replacements and open product questions are not dependencies.

## Sections

| Section | Holds | Never holds |
| --- | --- | --- |
| Title | A human-readable name for the contract | The ID alone |
| Description | The consumer, the expected behaviour, the conditions, the scope, and success and failure outcomes | How it is built |
| Rationale | Why the obligation exists and what a failure means to its consumer ([SKILL.md](SKILL.md#sections)) | A restatement of the description, decision history |
| Sources | Optional: links a reader needs, such as an architecture decision record, a regulation or further reading ([sources.md](sources.md)) | Decision history, obligations, conditions, exceptions, classifications |
| Acceptance criteria | Numbered, externally meaningful outcomes under named conditions, including failure and boundary outcomes | Test steps, internal checks, operator needs |
| Verification Plan | The external evidence expected: what must be shown, the evidence category, the claim, assumptions, limits and open questions | Unit tests, test steps, internal strategies |
| Open questions | Optional: unresolved decisions or source conflicts | Anything already decided |

Acceptance criteria need no IDs of their own. The requirement is the unit of traceability. Evidence that
[cites a requirement](../acceptance-evidence/SKILL.md) names its ID and, where useful, the criterion number.

Optional sections a repository may add, when a person approves their content: an owner, explicitly approved design
constraints, and links to designs or to the requirement this one replaces.
