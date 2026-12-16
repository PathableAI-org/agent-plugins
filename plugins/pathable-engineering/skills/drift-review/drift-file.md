# Drift file

Each repository that runs the `drift-review` skill keeps one drift file at `.agents/drift-review.md`. It holds what is
specific to the repository; the skill holds the procedure, the core categories, the finding fields and the issue
format. A repository may also keep documentation for people about its drift review; the skill does not read it.

The file is Markdown. The skill looks sections up by their `##` heading, so keep the headings below exactly. Links are
relative to `.agents/`.

## Sections

| Heading | Required | What it holds |
| --- | --- | --- |
| `## Areas` | Yes | One `###` subsection per area, headed by the area id in backticks, such as ``### `tokens` ``. Each has a one-line description, an `- Owners:` line linking the owning documents, an optional `- Scheduled: no` line for an area a scheduled run skips, a `- Paths:` list with one Git pathspec per item, indented two spaces and in backticks, and an optional `- Parts:` list for a large area. Paths include the area's tests and owning documents. Each `- Parts:` item, indented two spaces, is a part id in backticks, a colon and the part's pathspecs in backticks separated by commas, such as ``- `tokens`: `src/tokens`, `tests/tokens*` ``; together the parts cover the area's source, stories and tests, since the review reads the owning documents itself. The skill's [Review](SKILL.md#3-review) step says how it uses them. Update both lists in the same pull request that moves code or adds an owning document |
| `## Threshold` | No | The size above which an area is reviewed in parts, as `<files> files or <lines> lines`, such as `150 files or 15000 lines`. An area over either number is large. Without the section the skill uses its default, which its [Choose the area](SKILL.md#2-choose-the-area) step gives |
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
- Parts:
  - `store`: `packages/services/src/session/store`, `packages/services/tests/session-store*.test.ts`
  - `reference`: `packages/services/src/session/reference`, `packages/services/tests/session-reference*.test.ts`

## Threshold

100 files or 10000 lines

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
