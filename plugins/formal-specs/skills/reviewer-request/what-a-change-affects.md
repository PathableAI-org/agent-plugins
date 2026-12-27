# What a change affects

Read when a diff, commit, branch or pull request decides what is judged. Shared by the `reviewer-request`, `assess-spec`
and `assess-tests` skills. The first list is for `assess-spec`, `coverage-reviewer` and `translation-reviewer`, and the
second for `assess-tests` and `test-reviewer`. The three reviewers read theirs only when their request has no `subject`.

Start from the changed files and look from both sides, whichever side changed. An item, or the part of one that follows
a name in brackets, is only for the one named. Everything else is for everyone who reads that list.

## Contracts and claims

A **contract** is a requirement or operations expectation. "Coverage review" and "translation review" name both the
reviewer, when it works out its own subject, and `assess-spec`, when it lists what that reviewer judges.

- **a changed contract** (coverage review): the contract, every claim that serves it, and every contract that depends on
  it for what it promises;
- **a changed claim,** one added, reworded, removed or given other IDs under Serves: the claim, for the translation
  review only while it is there at `head`; and (coverage review) every contract it serves at `base` or at `head`;
- **a changed row of the visible-outcomes table** (coverage review): the claims it names, and every contract the row or
  those claims serve;
- **a changed glossary term:** every claim that uses it, and (coverage review) every contract that uses it;
- **a changed model, table or rules file:** every claim it holds, changed or not, and (coverage review) the contracts
  those serve;
- **a file that opens or imports a changed one,** directly or through another file (translation review): each claim it
  holds, when the change could alter what the claim's check says;
- **a changed claim map** (`translation-reviewer` alone): every claim it has a row for, changed or not. For
  `assess-spec`, only the rows that changed count;
- **a claim the coverage review takes that serves no contract** (coverage review): the contracts under both roots that
  speak of the same things;
- **a claim that no contract stands behind** (`assess-spec` alone, whose step 1 says which those are): the claim, when
  the change touches its sentence, model, table, rule or check, or retires or deletes a contract it serves.

## Claims and tests

- **a claim** added, reworded, removed or given a new pending mark, or one whose mark is removed;
- **a glossary term, table or rule** that changed: every claim that rests on it, and for a row of the visible-outcomes
  table, every claim it names;
- **a test** added, changed or deleted, or one that uses a changed helper or fixture: every claim it cites at `base` or
  at `head`, and the test itself when it cites none, or (`assess-tests` alone) when it cites an ID that is unknown or
  retired;
- **a claim retired or removed** (`assess-tests` alone): each test that still cites it;
- **an accepted gap** added, changed or removed: the claim it names;
- **the line that says the tests have moved over** added or taken out: every test that cites a requirement or operations
  expectation, even beside a claim;
- **product code:** every claim the changed lines could break, such as one about an operation the change adds.
