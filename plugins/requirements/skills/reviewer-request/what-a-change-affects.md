# What a change affects

Read when a diff, commit, branch or pull request decides what is judged. Shared by the `reviewer-request`,
`formal-specs:assess-spec` and `assess-tests` skills. The first list is for `formal-specs:assess-spec`,
`formal-specs:coverage-reviewer` and `formal-specs:translation-reviewer`, and the second for `assess-tests` and
`test-reviewer`. The three reviewers read theirs only when their request has no `subject`.

Start from the changed files and look from both sides, whichever side changed. An item with a name in brackets, or the
part of an item that follows one, is only for the one named. Everything else is for everyone who reads that list.

## Contracts and claims

A **contract** is a requirement of any classification, an operations expectation included. The **requirement roots**
hold them all, as `requirement-writing`'s `classifications.md` reference says. `assess-spec` takes every contract that
`coverage-reviewer` takes. Of the claims, it lists only those of the two items that name it. The others reach its
reviewers through the contracts on the list, so one whose contracts are all off the list is not judged. In a claim map,
it counts only the rows that changed.

- **a changed contract** (`coverage-reviewer`): the contract, every claim that serves it, and every contract that
  depends on it for what it promises;
- **a changed claim,** one added, reworded, removed or given other IDs under Serves: the claim, which
  `translation-reviewer` takes only while it is there at `head`, and (`coverage-reviewer`) every contract it serves at
  `base` or at `head`;
- **a changed row of the visible-outcomes table** (`coverage-reviewer`): the claims it names, and every contract the row
  or those claims serve;
- **a changed glossary term:** every claim that uses it, for `translation-reviewer` in its sentence, and
  (`coverage-reviewer`) every contract that uses it;
- **a changed model, table or rules file:** every claim it holds, changed or not, and (`coverage-reviewer`) the
  contracts those serve;
- **a changed claim map** (`translation-reviewer`): every claim it has a row for, changed or not;
- **a dependent claim** (`translation-reviewer` and `assess-spec`): each claim held by a file that opens or imports a
  changed one, directly or through another file, when the change could alter what the claim's check says;
- **a claim that serves no contract** and that another item here gives `coverage-reviewer` (`coverage-reviewer`): the
  contracts under the requirement roots that speak of the same things;
- **a claim that no contract stands behind** (`assess-spec`, whose step 1 says which those are): the claim, when the
  change touches its sentence, model, table, rule or check, or retires or deletes a contract it serves.

## Claims and tests

"What a claim is" in the `claim-coverage` skill says what a claim is in this repository. An acceptance criterion counts
as one only where it says so.

- **a claim** added, reworded, removed or given a new pending mark, or one whose mark is removed;
- **a glossary term, table or rule** that changed, or a definition or limit in a requirement's Description where
  criteria are the claims: every claim that rests on it, and for a row of the visible-outcomes table, every claim it
  names;
- **a test** added, changed or deleted, or one that uses a changed helper or fixture: every claim it cites at `base` or
  at `head`, and the test itself when it cites none;
- **a test** added or changed that cites an ID that is unknown or retired (`assess-tests`): the test itself;
- **a claim retired or removed** (`assess-tests`): each test that still cites it;
- **an accepted gap** added, changed or removed: the claim it names;
- **the line that says the tests have moved over** added or taken out: every test that cites a whole requirement, even
  beside a claim;
- **product code:** every claim the changed lines could break, such as one about an operation the change adds.
