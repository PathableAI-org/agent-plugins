# Pull request

Read this at [Round](SKILL.md#round) step 6.

## Pull request body

Use the repository's pull request template (`docs.pr-template`) and its headings. Fill each heading the template has,
and put the **Evidence** section below in it, extended by the profile's `evidence-extras`. Paste or link the confirmed
task so a reviewer can read what was accepted. Post no reviewer findings or records on the pull request: the Evidence
section is where they go.

Open the pull request ready for review, not draft, since all static review is done. When the verifier reports after
the push, bring its claims table and `Verified SHA` current before you ask for the merge approval; `Verified SHA` must
be the head the approval names.

## Evidence section

````markdown
## Evidence

Selection: required: code, scope, verifier (final selection output below)
Specialists: <each `builders` and `reviewers` entry that applied, with the path or the `when` reason it matched and the part each builder wrote; or none applied; leave the line out when the profile has no `builders` and no `reviewers` entry with `paths` or `when`>
Test gate: <with `test-gate`, the entries that applied, the rounds, each time it ran again after it was clear and why, and each finding in the table below; or did not run: reason; leave the line out when the profile has no `test-gate`>
Checks: final check pass green on <short SHA>; red on base: <result, or not applicable: reason>
Reviews: code, scope, verifier; <n> rounds
Check passes: <short SHA> <count>, ...
Carried forward: <with checks.stages, each fix round's head, the full pass's short SHA and the checks carried from it; or none>

| Reviewer | ID   | Severity | Closure                | Summary                                       |
| -------- | ---- | -------- | ---------------------- | --------------------------------------------- |
| code     | CR-1 | blocking | fixed                  | Retry loop never exits on a closed connection |
| scope    | SR-1 | advisory | justified              | Extra helper is needed by the second criterion |
| code     | CR-2 | advisory | fixed, not re-reviewed | Misleading name on the cache key              |

Claims (when the verifier ran):

| Claim | Result      | Evidence                         | Limits             |
| ----- | ----------- | -------------------------------- | ------------------ |
| V-1   | established | Screenshot of the saved record   | Seeded data only   |

Verified SHA: <full SHA, when the verifier ran>
Durable tests added: <each new committed test and the spec claim IDs it protects or the consumer that depends on its claim; or none>
One-off evidence: <each check run once for this change, with its result; or none>
Test changes: <each deleted, skipped, loosened, moved or stricter check, each change to protected evidence and
each accepted gap added or widened, with the person's answer or "decided without asking"; or none>
New dependencies: <each package added, why, and the person's answer or "decided without asking"; or none>
Conflicts: <each conflict the implementer reported and how it was settled; or none>
Step-ups: <role, round, cause, old setting → new setting; or none>
Lead edits: <each edit you wrote yourself and why; or none>
Stops for the person: <each stop as category: question → answer, changed what shipped: yes or no; each standing decision applied without asking, which counts as a stop, in the same form with "standing decision <record URL>" before the question; or none>
Plan approval: <under merge: plan-approved in shadow mode, would self-merge yes or no (first failing item), then person changed: yes or no once they answer; in on mode, merged by plan approval, or would self-merge no (first failing item) when the person approves instead; leave the line out in off mode, for a pull request approved as routine, and under any other merge value>

Decided without asking:

| Category  | Decision                                  | Reason                                 | To reverse                   |
| --------- | ----------------------------------------- | -------------------------------------- | ---------------------------- |
| test-move | Moved the parser tests to `parse.test.ts` | The module split; no assertion changed | Move them back in one commit |
| wording   | Kept "sign in" over "log in"              | The glossary uses "sign in"            | Replace the two strings      |

Or `Decided without asking: none`.
````

Put the final selection output in a collapsed `<details>` block under the table. Record each step-up as
[models-and-effort.md](models-and-effort.md#stepping-up) says. Fill `Stops for the person` and `Decided without
asking` as [Stop points](SKILL.md#stop-points) says, with its categories. Write the `Plan approval` line in one of
these forms, as [Modes](plan-approval.md#modes) says: `would self-merge yes`, `would self-merge no (<n>: <reason>)` naming
the first failing [item](plan-approval.md#the-six-items), either followed by `; person changed: yes` or `; person changed:
no` once the person answers, or `merged by plan approval`.
