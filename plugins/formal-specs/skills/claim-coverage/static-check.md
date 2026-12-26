# Static check of claims and tests

Read when writing a repository's static check of its claims and citations, or when looking for the same findings by
hand.

The check compares the claim IDs in the spec's claim maps with the IDs that tests, types and constraints cite, and with
the accepted gaps. It finds a cited requirement or operations expectation by the ID formats in the planning file. It is
defined by what it reports. Each repository that wants one supplies its own script, and adding it to that repository's
checks is that repository's decision. Without a script, a reviewer finds the same things by searching.

| Finding | Result |
| --- | --- |
| A claim has no permanent protection and no accepted gap, and is not pending | Fail |
| A test cites an unknown or retired claim | Fail |
| A test cites a requirement or an operations expectation | Reported until the repository has [moved over](SKILL.md#automated-tests-cite-only-the-spec), then fail |
| A claim changed and the tests citing it did not, or the other way round | Sent to the reviewers |
| A claim looks like it needs an end-to-end test and has none | Hint |

- **What it sees.** The check reads citations, so it finds a claim that nothing cites. It does not show that a test
  citing a claim would fail for it, or that every part of the claim is covered. A pass is never reported as "the claims
  are covered".
- **Pending claims** are listed apart from the covered ones on every run. The check knows one by the mark the planning
  file's `## Tests` section gives, on the waiting test or, for a claim with no tests yet, in the place it names. A claim
  whose code is not built carries that mark from the change that adds it, so a spec can merge before its code. A claim
  about code that already exists is not pending, and fails until it is protected or the person accepts a gap.
- **Reported** means listed on every run, with the test and the ID it cites, while the check still passes.
- **Claims behind an old citation.** Until the repository has moved over, a claim that nothing cites is reported instead
  of failing when a test cites a requirement or operations expectation that the claim serves: the test may protect it,
  and the check cannot tell. A reviewer reads the test and says.
- **Accepted gaps** are listed with their reasons. One that names an unknown or retired claim is listed for removal.
- **Types and constraints** count as tests here: one that cites a claim is a citation, and a change to it is a change
  to the claim's tests.
- **Visible outcomes.** A change to a row of the spec's visible-outcomes table is a change to each claim the row names.
- **Sent to the reviewers** is not a failure. A reviewer reads the claim and its tests and says whether they still
  match.
- **A hint** never fails. A claim that names an external service, a browser or separate processes is one sign.
