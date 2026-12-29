# From spec to code

Read when deriving code or tests from a spec, or when planning the work that does. Shared by the `spec-writing`
and `spec-tests` skills.

The spec holds no implementation code. During development, a person or an implementer agent derives the code from the
spec, element by element. This table is the mapping. Use the repository's own conventions for each kind of code.

| Spec element | Becomes in code |
| --- | --- |
| Glossary term | The name used in code for that concept |
| Visible-outcomes row | The mapping from the outcome to the response or message, and the expected value of the tests that see it |
| Alloy signature and its fields | A domain type and its schema |
| Alloy fact | A database constraint, with a test that the database rejects a violation; or, when the planning says so, a named operation that keeps it |
| Alloy assertion | No code of its own: it follows from the facts, so what protects those facts protects its claim. One about a whole run is protected as something that stays fixed ("Choose the protection" in `requirements:claim-coverage`). A failing assertion means a missing fact |
| Evidence row | A type with one constructor, made only by its stage, with its type test |
| Stage | A function from the evidence it needs to the evidence it gives |
| Handler row | A handler whose input is its evidence type |
| Quint action and its outcomes | An operation and its error cases |
| Quint invariant | A test that forces the actors to overlap, with replayed model traces as a recommended extra |
| Rule property | A property test against a simple reference |
| Named example | An example test |
| Decision table | A function with one case per row, an example test per row, and a property test per intent claim |
| Reason beside a row, fact or action | The constraint or structure in code that makes it true, such as one transaction for a check and its write |

## Rules

- **Cite claim IDs.** A task and a pull request name the claims they deliver. The `requirements:claim-coverage` skill,
  with [`spec-tests`](../spec-tests/SKILL.md), says how tests and types protect and cite a claim, and what to use when
  the language cannot express a protection this table names.
- **The spec changes first.** When the code cannot meet the spec, stop and report the conflict. The person decides
  whether the spec or the design changes; the spec is updated before the code.
- **Don't widen the spec in code.** Behaviour the spec does not mention is either out of scope (Limits) or a gap to
  report, not something to decide while coding.
