# From spec to code

The spec holds no implementation code. During development, a person or an implementer agent derives the code from the
spec, element by element. This table is the mapping. Use the repository's own conventions for each kind of code.

| Spec element | Becomes in code |
| --- | --- |
| Glossary term | The name used in code for that concept |
| Alloy signature and its fields | A domain type and its schema |
| Alloy fact | A database constraint, with a test that the database rejects a violation; or, when the planning says so, a named operation that keeps it |
| Alloy assertion | Nothing new: it follows from the facts. A failing assertion means a missing fact |
| Evidence row | A type with one constructor, made only by its stage |
| Stage | A function from the evidence it needs to the evidence it gives |
| Handler row | A handler whose input is its evidence type |
| Quint action and its outcomes | An operation and its error cases |
| Quint invariant | A check on traces replayed against the running code, or a model-based property test |
| Rule property | A property test against a simple reference |
| Named example | An example test |
| Decision table | A function with one case per row, an example test per row, and a property test per intent claim |
| Reason beside a row, fact or action | The constraint or structure in code that makes it true, such as one transaction for a check and its write |

## Rules

- **Cite claim IDs.** A task, a test and a pull request name the claims they deliver or check. A test that cites a
  claim must observe that claim's violation, not only mention the ID.
- **The spec changes first.** When the code cannot meet the spec, stop and report the conflict. The person decides
  whether the spec or the design changes; the spec is updated before the code.
- **Don't widen the spec in code.** Behaviour the spec does not mention is either out of scope (Limits) or a gap to
  report, not something to decide while coding.
