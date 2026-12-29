# Who reports what

Shared by the `spec-reviewer`, `coverage-reviewer`, `translation-reviewer` and `spec-checker` agents and by the
`spec-writing` and `spec-check` skills. Read before you report on a spec, to leave out what another agent reports.

A **contract** is a requirement of any classification, an operations expectation included. The table has a row for each
problem that two of these agents could both report. The agent a row names raises it, as a finding, a question for the
person or the list entry the row names. Every other agent leaves it out, whatever its own file says. A problem with no
row here is for the agent whose file or checklist asks for it.

- **Touched.** A claim is touched when the change touches its sentence or a model, table, rule or check that holds it.
  A change elsewhere in the claim's file does not touch it. A visible-outcomes row is touched when the change touches
  the row.
- **Whether the spec reviewer runs.** With `subject` in the request it does not run beside you, and the last column
  applies. Otherwise take it as running. The spec checker does not run with `subject` either: leave out what the column
  gives it all the same, since a spec check reports it.

| Problem | With the spec reviewer | Without it |
| --- | --- | --- |
| A contract promises something that no claim or visible-outcomes row covers, a missing row for what a contract promises an outsider included | `coverage-reviewer` | `coverage-reviewer` |
| A claim or visible-outcomes row contradicts a contract | `spec-reviewer` when it is touched, otherwise `coverage-reviewer` | `coverage-reviewer` |
| A claim or visible-outcomes row says something that someone would have to be told about, that no contract promises and that is not marked `design, visible` | `spec-reviewer` when it is touched, otherwise `coverage-reviewer` | `coverage-reviewer` |
| A rule or Limits line states such behaviour and calls it a design choice | `spec-reviewer` when the line is in a changed file, otherwise `coverage-reviewer` | `coverage-reviewer` |
| A model, table, rule or Limits line states such behaviour without calling it a design choice | `coverage-reviewer` | `coverage-reviewer` |
| A design claim has no reason | `spec-reviewer` when it is touched, otherwise `coverage-reviewer` as `needless` | `coverage-reviewer` as `needless` |
| A claim's sentence is written outside the claim map | `spec-reviewer` when a changed file holds the copy, otherwise `coverage-reviewer` | `coverage-reviewer` |
| A signature, enum, evidence row or component behaviour is written twice in the same words | `spec-reviewer` when a changed file holds one of the copies, otherwise `coverage-reviewer` | `coverage-reviewer` |
| One idea is written twice in different words | `coverage-reviewer` | `coverage-reviewer` |
| The model leaves no way for the claim to be broken: a guard, fact, stubbed collaborator or atomic step rules out the bug the claim is about | `spec-reviewer` when the claim is touched, otherwise `translation-reviewer` | `translation-reviewer` |
| In any other way, a check says less or more than its claim's sentence, or leaves out a case the sentence speaks about | `translation-reviewer` | `translation-reviewer` |
| Nothing holds a claim, or only a rules file holds one whose shape has a tool | `translation-reviewer` | `translation-reviewer` |
| A check cites nothing or restates the model | `spec-reviewer` | `spec-checker`, under `Worth` |
| A model's constants break the constants rule or have no reason | `spec-reviewer` | `spec-checker`, on its `Constants` line |
| A run shows a problem: a failed typecheck or check, a witness not found, a planted bug that no check catches | `spec-checker` | `spec-checker` |

The spec checker fills in every line of its report whoever raises the finding. A requirement problem is outside the
table: each agent that meets one reports it.
