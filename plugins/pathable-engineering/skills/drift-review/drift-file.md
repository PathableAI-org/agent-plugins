# Drift file

Each repository that runs the `drift-review` skill keeps one drift file at `.agents/drift-review.md`. It holds what is
specific to the repository; the skill holds the procedure, the core categories, the finding fields and the issue
format. A repository may also keep documentation for people about its drift review; the skill does not read it.

The file is Markdown. The skill looks sections up by their `##` heading, so keep the headings below exactly. Links are
relative to `.agents/`.

## Sections

| Heading | Required | What it holds |
| --- | --- | --- |
| `## Areas` | Yes | One `###` subsection per area, headed by the area id in backticks, such as ``### `tokens` ``. Each has a one-line description, an `- Owners:` line linking the owning documents, an optional `- Scheduled: no` line for an area a scheduled run skips, and a `- Paths:` list with one Git pathspec per item, indented two spaces and in backticks. Paths include the area's tests and owning documents. Update the list in the same pull request that moves code or adds an owning document |
| `## Categories` | No | Extra categories, as a table of category and the drift it looks for, followed by the checks for each. A category may also tighten a core category, such as naming the module-boundary rule `module-ownership` enforces |
| `## Context-only tools` | No | Tools whose output the review may read but never files, such as lint, typecheck or a dead-code finder |
| `## Label` | No | `ask` (the default: an interactive run may create the `drift` label with the person's approval) or `never-create` |
| `## Extra rules` | No | Documents that can approve an exception (a constitution, a feature record), and any other rule the review follows in this repository |

## Example

````markdown
# Drift review

## Areas

### `session-store`

The session service, its stored record and the opaque reference.

- Owners: [session state](../docs/session-state.md)
- Paths:
  - `docs/session-state.md`
  - `packages/services/src/session`
  - `packages/services/tests/session*.test.ts`

## Categories

| Category | Drift it looks for |
| --- | --- |
| `token-usage` | Raw values that have a semantic token |

- **token-usage**: search the area for raw colour, size and shadow values.

## Context-only tools

Lint and typecheck.

## Label

never-create
````
