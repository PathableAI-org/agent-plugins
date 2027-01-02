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
| Description | One short paragraph: who relies on the contract and what they get ([SKILL.md](SKILL.md#sections)) | Obligations, conditions, exceptions, definitions, limits, how it is built |
| Rationale | Why the obligation exists and what a failure means to its consumer ([SKILL.md](SKILL.md#sections)) | A restatement of the description, decision history |
| Sources | Optional: links a reader needs, such as an architecture decision record, a regulation or further reading ([sources.md](sources.md)) | Decision history, obligations, conditions, exceptions, classifications |
| Definitions | Optional: [each named term or limit that only this requirement uses](#definitions) | Obligations, a term that another requirement or a spec uses too |
| Acceptance criteria | Numbered, externally meaningful outcomes under named conditions, including failure and boundary outcomes: every obligation, condition and exception of the contract. [Without a spec](#acceptance-criteria-without-a-spec), each has a written-out ID | Test steps, internal checks, the text of a definition |
| Verification Plan | Only when [the planning file turns it on](verification-plans.md): the external evidence expected: what must be shown, the evidence category, the claim, assumptions, limits and open questions | Unit tests, test steps, internal strategies |
| Open questions | Optional: unresolved decisions or source conflicts | Anything already decided |

Evidence that [cites a requirement](../acceptance-evidence/SKILL.md) names its ID and, where useful, the criterion.

## Definitions

A short list, just before the acceptance criteria, with one term or limit in each item. [Naming](SKILL.md#naming) says
what gets a name:

```markdown
## Definitions

- A booking must be considered upcoming if its slot has not started.
- The booking limit must be 3 upcoming bookings for each member of a team.
```

Each criterion then uses the term: "When a member who has reached the booking limit asks for another slot, the request
is refused, and the member is told the limit."

When the contract promises nothing about a case, word the condition of each criterion, or the definition of a term that
the criteria use, so that it does not cover the case.

## Acceptance criteria without a spec

In a repository that [keeps a spec](../claim-coverage/SKILL.md#what-a-claim-is), acceptance criteria are a numbered list
and need no IDs of their own. In one that keeps none, tests cite the criteria, so each one starts with its
[ID](ids-and-lifecycle.md#criterion-ids), written out in a bulleted list. A list number is never cited, because Markdown
numbers a list again when an item is removed:

```markdown
## Acceptance criteria

- **REQ-BOOK-005.1:** When a member asks for a room's bookings, the answer holds every active booking of that room.
- **REQ-BOOK-005.3:** When a member asks for the bookings of a room that does not exist, the request is refused, and the
  member is told that there is no such room.
```

Criterion 2 was removed, and its number stays unused.

Optional sections a repository may add, when a person approves their content: an owner, explicitly approved design
constraints, and links to designs or to the requirement this one replaces.
