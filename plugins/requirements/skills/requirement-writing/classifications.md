# Classifications and options

Read when a repository's planning file lists classifications for its requirements, or when you write the part of that
file that does. Shared by the `requirement-writing`, `operations-writing`, `write-requirement`, `reviewer-request` and
`claim-coverage` skills.

A repository makes three choices in the `## Requirements` section of its planning file. A choice that the section does
not make has its default. Nobody asks the person about a default, and no reviewer reports one.

| Choice | How the section makes it | Default |
| --- | --- | --- |
| Classifications | It lists them | None: all requirements form one group, and no requirement needs a classification |
| Verification Plan | The line `Verification Plan: on`; no other wording turns it on | Off ([verification plans](verification-plans.md)) |
| Retired folder | The line `Retired folder: <path>`, with a path for each root that has one | None ([retiring](ids-and-lifecycle.md#change-replace-or-retire)) |

## What a classification gives

A classification needs only a name. Each other part is optional.

| Part | What it says |
| --- | --- |
| Name | The value a requirement holds under `classifications` |
| Who relies on it | The people who would have to be told before one of its requirements changed |
| Folder | Where its requirements live, in place of the requirements root |
| ID format | The format of their IDs, in place of the section's |
| Template | Their template, in place of the section's |
| Extra fields | Front matter fields and sections they have besides the usual ones |
| Writing guide | A skill or a file with more rules for them, and often a review checklist of its own |

- **Several at once.** A requirement may have several classifications, and at most one of them sets a folder. It follows
  the extra fields and the writing guide of each. When two of them give an ID format or a template, those of the one
  that sets the folder hold. When neither sets a folder, ask the person.
- **At least one, where any are listed.** A requirement in a classification's folder has that classification, whether or
  not its front matter names it.
- **A classification adds rules.** Where its writing guide and the `requirement-writing` skill differ, the guide wins,
  except on three basic rules that hold for every requirement: it states outcomes and not mechanisms, a file holds one
  requirement, and its sentences follow [Wording](SKILL.md#wording).

## The requirement roots

The **requirement roots** are the requirements root and each folder that a classification sets. A rule about
requirements, in any skill or agent, covers every requirement under all of them.

An **operations expectation** is a requirement in a classification for the people who run and change a system. It has no
rules of its own beyond what its classification gives.

## Which classification

**A requirement's own classification.** Whoever writes a requirement, where any classifications are listed, gives it at
least one: the one the request names, or the one that fits by who relies on it, where the section says, by its name and
by the requirements that already have it. Ask the person only when that is not clear.

**Sorting a single statement.** Ask whether a statement is in the right classification only when the section says who
relies on each classification it lists. When one of them does not say, never ask, and report no statement as misplaced.

- A statement belongs to a classification that names someone who would have to be told before the statement changed.
  Judge each acceptance criterion by itself.
- A statement is in the wrong classification when none of its requirement's classifications names those people. It moves
  to a requirement that has the right one.
- When no classification in the list names those people, ask the person which one the statement gets.

## Example

```markdown
## Requirements

- Root: `docs/requirements/`, with one folder for each area.
- IDs: `REQ-<AREA>-<NNN>`. Areas: `BOOK`, `AUTH`.
- Verification Plan: on
- Retired folder: `docs/requirements/retired/`

| Classification | Who relies on it | Folder | ID format | Extra fields | Writing guide |
| --- | --- | --- | --- | --- | --- |
| Functional | Members and admins | | | | |
| Regulatory | Auditors | | | | |
| Operations | Operators, on-call and the team shipping a change | `docs/operations/` | `OPS-<NNN>` | `area`: Diagnosis or Deployment; `serves`; a Limits section | `requirements:operations-writing` |
```
