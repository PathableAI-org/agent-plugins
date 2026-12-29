# Visible outcomes

Read when a claim has an outcome, or a pipeline a failure, that someone outside the system sees, or when writing,
changing or reviewing the table that says what they see. Shared by the `spec-writing`, `write-spec` and
`requirements:claim-coverage` skills.

A claim says when an outcome happens. The visible-outcomes table says what that outcome looks like to an **outsider**: a
person or program that uses, runs or audits the system without reading its code. Tests take their expected values from
it. A row is part of what the spec states, as a claim is.

## Format

The table goes in the `README.md` that holds the claim map, under the map, with the heading `## Visible outcomes`:

```markdown
| Outcome | Claims | What an outsider sees | Serves |
| --- | --- | --- | --- |
| Refused as not found | LOAN-004 | A 404 response | REQ-LOAN-002 |
| Refused because a book is overdue | LOAN-003 | A 409 response | design, visible |

- **The 409 for an overdue book:** it tells a client that the same request can succeed later. Not promised, because
  no client branches on it yet.
```

- **Outcome:** in the words of the claims, the glossary or the evidence table's `Fails with` column.
- **Claims:** the ID of each claim that says when the outcome happens. For a pipeline failure that no claim names, the
  ID of the pipeline's order claim that the failing stage helps to keep.
- **What an outsider sees:** the response code, or what the answer tells them.
- **Serves:** the ID of the requirement or operations expectation that promises it, or `design, visible`.

## Rules

- **Every row has a source.** A row whose text the cited contract does not promise is a visible design choice. The
  person makes that choice as they do for a [visible design claim](claims.md#design-claims): a contract promises it
  first, or `Serves` reads `design, visible`. The reason for a design row is under the table, and says why the
  design needs it and why it is not promised. Rows with the same reason share it.
- **One source for each row.** When a contract promises only part of what an outsider sees, such as that a member is
  told why but not the response code, the rest is a row of its own.
- **One answer for each case.** Every case of an outcome in the table has one answer. When one request can meet two
  outcomes, the rows say which of them the answer shows.
- **What, never when.** A row that says when an outcome happens states a claim: write the claim. A row does not repeat
  what its claims already say about the answer.
- **The code stays out of the claims.** No claim names a response code. A claim about the outcome survives a change
  of code, and a changed row retires no claim ID.
- **Out of the table and the spec:** URL paths, the text of a page, button or message, the names of a response's fields,
  and selectors. "The answer says that the slot is taken" is a row; the message's wording is the product's.
- **Every outcome that a claim or a `Fails with` column names and an outsider sees has a row,** unless the claims
  already say all that they see or Limits lists the outcome with the reason.
