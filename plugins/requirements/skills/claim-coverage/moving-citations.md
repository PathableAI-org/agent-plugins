# Moving a test from a requirement to claims

Read when a test in a repository that keeps a spec cites a requirement or an operations expectation, called a
**contract** below, or when saying that a repository has [moved over](SKILL.md#automated-tests-cite-only-the-spec).
Shared by the `claim-coverage` and `acceptance-evidence` skills.

## Move one test

1. **Read** the test with its helpers, and list what it asserts. Read each contract it cites as it is on the default
   branch.
2. **Find the candidate claims.** Start with the claims whose `Serves` entry in the claim map names the contract, and
   the claims named by each row of the visible-outcomes table (the `visible-outcomes.md` reference of
   `formal-specs:spec-writing`) whose `Serves` names it. For an assertion none of them states, search every other claim
   and row, the design ones included.
3. **Keep the claims the test would fail for.** For each candidate, describe a realistic way the code could break it,
   and name the assertion that would then fail. When reading does not settle it, plant that break in a scratch copy and
   run the test. A claim need not serve the contract, and serving it is not enough.
4. **Check each assertion.** It enforces one of the claims you kept, or a row that names one, and its expected value
   [comes from the spec](SKILL.md#expected-values). An assertion for which neither holds is a [spec gap](#spec-gaps)
   when a contract promises what it checks. Otherwise ask whether [its rule belongs in the
   spec](SKILL.md#spec-claim-or-implementation-rule). When the rule is a missing claim, report it, and leave the
   assertion and its old citation as they are until the person answers. Otherwise the assertion needs no citation and
   keeps its place only when it has [a reason of its own](SKILL.md#durable-by-default). Report one with none.
5. **Swap the citations.** Add the claims you kept, in the form the `## Tests` section gives, and take the old citation
   out in the same change, with any partial marker that belongs to it. What the marker says is still open is a part of a
   claim that needs protection, or a spec gap.

When an assertion enforces what the contract promises but its claim does not name the contract under `Serves`, move the
citation and report the missing entry to the person, since the contract is no longer reached from the test.

Change no assertion in the move. A test that is weaker or stricter than its claim is reported, and fixed as its own
change. Update whatever selects tests by the old citation, such as a filter or a report, in the change that removes it.

Evidence outside the automated tests keeps its citation.

## Spec gaps

A **spec gap** here is something a contract promises and a test asserts, but no claim states. Report it to the person:

- the contract, and the words that promise what the assertion checks;
- the assertion, and the case that shows it;
- each claim that comes close, and why the test would not fail for it or why it does not say this;
- the answers: state it in the spec through `formal-specs:write-spec`, or drop the assertion, which leaves
  the promise with no test. Recommend one.

Never write the claim, and never cite the nearest one instead. Until the person answers, leave the test and its old
citation as they are. A test that enforces a claim and also has a gap cites the claim and keeps the old citation beside
it until the gap is settled. When careful readers would read the contract itself in different ways, report a requirement
problem, as `pathable-engineering:role-common` gives its form.

## Say that the repository has moved over

Add the line `Tests have moved over to the spec.` to the planning file's `## Tests` section in the change that leaves no
automated test citing a contract. An open spec gap that keeps an old citation holds the line back. Taking a merged line
out loosens a check, so only the person decides it.
