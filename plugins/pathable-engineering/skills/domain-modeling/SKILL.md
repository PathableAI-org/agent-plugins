---
name: domain-modeling
description: Sharpen a repository's domain vocabulary in GLOSSARY.md and route its decisions to their owning documents. Use when discussing terminology or naming, when a term conflicts with how a document or the code uses it, or when a decision should be recorded.
---

# Domain modeling

<!-- Adapted from mattpocock/skills skills/engineering/domain-modeling/SKILL.md, ADR-FORMAT.md and GLOSSARY-FORMAT.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Actively sharpen the project's language and route its decisions as you design: challenge terms, invent edge cases and
write down, or propose writing down, what settles. Merely reading a document for vocabulary is not this skill.

Spec claims count as a source of terms. A claim that uses a domain noun the glossary does not define, or uses it
differently, is a conflict to surface like any other. The `spec-writing` skill, when the `formal-specs` plugin is
installed, says how claims use the glossary.

Read the repository's planning file at `.agents/planning.md` first. The `grilling` skill's
[planning-file.md](../grilling/planning-file.md) says what each section means. Its `## Vocabulary`, `## Cross-checks`,
`## Edge cases`, `## Decisions`, `## Glossary writes` and `## Extra rules` sections supply this repository's sources,
owners and rules. Without a planning file, say so, and ask the person where terms and decisions belong before writing
anything.

`GLOSSARY.md` at the repository root owns the domain vocabulary. Treat the repository as a single context. If the file
does not exist yet, tell the person the glossary has not been started and ask before creating it. Never create
`docs/adr/` or `GLOSSARY-MAP.md` unless the planning file names them: decisions go to the documents that own their
topic.

Never name a client or partner in a glossary entry, example, quotation, decision or link label. Use a generic
description, such as "a source provider" or "a client-supplied form".

## Terms

### Challenge against the glossary and the current owners

When the person uses a term that conflicts with its owner, say so at once. Check first against `GLOSSARY.md`, if it
exists, then against the sources the planning file's `## Vocabulary` section lists.

Naming conventions stay owned by the documents that set them; `GLOSSARY.md` defines what terms mean. When a glossary
term would contradict one of those documents, surface it rather than silently diverging.

Example: "The requirements use 'session' for the signed-in session that idles out, but you seem to mean one visit
with a participant. Which do you mean?"

### Sharpen fuzzy language

When a term is vague or overloaded, propose one canonical term and say which others to avoid. For example, "tenant",
"organization" and "agency" may all be used for one concept; pick one and list the rest under `_Avoid_`.

These wordings in a rule usually hide a missing term. Propose one for each:

- "have" between two independent things: name the relation, such as "assigned to" or "approved by";
- "etc." or "such as" closing a list: name the whole set;
- the same list of conditions in more than one rule: name the list;
- a number written into a rule: name the threshold;
- a condition written into a rule: name the condition.

When the `formal-specs` plugin is installed, its `rule-writing` skill has the forms for naming each one.

### Stress-test with scenarios

Invent concrete edge cases that probe the boundary between two concepts and force the person to be precise, of the
kind the planning file's `## Edge cases` section describes: the same thing reached two ways, a record started and never
finished, a consumer on an older version.

### Cross-check the sources

When the person says how something works, check that the documents and the code agree, as the planning file's
`## Cross-checks` section says. Surface any contradiction: "The document says an expired session is never revived, but
this read path returns the record after its deadline. Which is right?" Do not settle it by choosing a side yourself.
Where the planning file says which side wins, say so; otherwise the person decides.

### Record terms inline

When a term is resolved, record it right there. Do not batch terms up. Follow the planning file's `## Glossary writes`:

- `propose` (the default): show the proposed entry or change and write it only when the person says yes. If the person
  later disagrees, propose the edit or removal at once.
- `direct`: write the entry as it settles, creating the file on the first one, and tell the person what you added or
  changed. If the person disagrees, edit or remove it at once.

`GLOSSARY.md` is a glossary and nothing else: not a requirement, a spec, a scratch pad or a place for decisions.

#### Format

This example shows the format only. Its terms are illustrations.

```md
# Example project

Example project: a multi-tenant application in which coaches document services they deliver to participants.

## People

**Coach**:
The authenticated person who delivers a service to a participant and documents it.
_Avoid_: Staff, worker

## Records

**Service record**:
The documentation of one service delivered to one participant.
_Avoid_: Visit, log
```

Rules:

- **Structure.** A title, a one or two sentence description of the context and why it exists, then terms, grouped under
  subheadings when clusters emerge. A flat list is fine if all terms belong to one area.
- **Entry.** `**Term**:` then a one or two sentence definition of what it IS, not what it does, then an `_Avoid_:` line
  with the rejected synonyms, when there are any.
- **Be opinionated.** When several words name one concept, pick the best and list the others under `_Avoid_`.
- **Only terms specific to this project.** No general programming or regulatory concepts (timeouts, error types,
  utility patterns), even if the repository uses them heavily. Ask: does this term mean something particular here?
- **No implementation details.** No file paths, and no class, service, schema, table or token names as the definition.
  An entry may name the public class, token or type it corresponds to only when that helps a reader find it, as a
  trailing mention and never as the definition. If the definition would change when the implementation changes, leave
  it out.
- **No client or partner names**, as above.

If a settled term needs a change to another owning document (a naming convention, a requirement, a page or the code),
route it as the "Decisions" section below says. If no owner fits, ask where it belongs; do not invent a home.

## Decisions

Offer to record a decision only when all three hold:

1. **Hard to reverse**: changing your mind later costs something real.
2. **Surprising without context**: a future reader will wonder why it was done this way.
3. **The result of a real trade-off**: there were genuine alternatives and one was picked for specific reasons.

If any is missing, skip it. An easy decision will simply be reversed, an unsurprising one needs no explanation and an
obvious one has no alternative to record.

Route it to the owner the planning file's `## Decisions` section names for its kind, in the way that section says:
an edit you make once the person says yes, or a proposal through the skill or workflow it names. Never edit a document
the planning file says changes only through another workflow.

Keep each entry short: the decision, one to three sentences on why, and the rejected options when their rejection is
not obvious. Show the proposed edit and apply it only when the person says yes.
