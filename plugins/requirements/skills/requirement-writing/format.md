# Format

One Markdown file per requirement, named by its ID, in the area folder that owns the obligation. Use the template the
planning file names, when it names one; it may add sections to the ones below but not remove them.

## Frontmatter

Minimal YAML: the ID, its classifications when the planning file lists any, its hard prerequisites and the fields its
classifications add. Nothing Git already records (author, dates, status).

```yaml
---
id: REQ-BOOK-002
classifications:
  - Functional
dependencies:
  - REQ-BOOK-001
---
```

**Classifications** are the ones the planning file lists ([classifications.md](classifications.md)). When it lists none,
leave the field out. Classification is not a source: [sources.md](sources.md) says which requirements link their
regulation.

**Dependencies** list only hard prerequisites: requirements that must hold for this one to make sense. Related
behaviour, replacements and open product questions are not dependencies.

## Sections

| Section | Holds | Never holds |
| --- | --- | --- |
| Title | A human-readable name for the contract | The ID alone |
| Description | The consumer, the expected behaviour, the conditions, the scope, and success and failure outcomes | How it is built |
| Rationale | Why the obligation exists and what a failure means to its consumer ([SKILL.md](SKILL.md#sections)) | A restatement of the description, decision history |
| Sources | Optional: links a reader needs, such as an architecture decision record, a regulation or further reading ([sources.md](sources.md)) | Decision history, obligations, conditions, exceptions, classifications |
| Acceptance criteria | Numbered, externally meaningful outcomes under named conditions, including failure and boundary outcomes | Test steps, internal checks |
| Verification Plan | Only when [the planning file turns it on](verification-plans.md): the external evidence expected: what must be shown, the evidence category, the claim, assumptions, limits and open questions | Unit tests, test steps, internal strategies |
| Open questions | Optional: unresolved decisions or source conflicts | Anything already decided |

Acceptance criteria need no IDs of their own. The requirement is the unit of traceability. Evidence that
[cites a requirement](../acceptance-evidence/SKILL.md) names its ID and, where useful, the criterion number.

Optional sections a repository may add, when a person approves their content: an owner, explicitly approved design
constraints, and links to designs or to the requirement this one replaces.
