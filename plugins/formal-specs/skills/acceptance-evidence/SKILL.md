---
name: acceptance-evidence
description: Use when writing, scaffolding or reviewing evidence outside the automated tests that cites a requirement ID - manual procedures and reviews, drills, policy or telemetry checks - or judging whether it supports the requirement it names. In a repository without a spec, also for behaviour scenarios and end-to-end tests that cite one; where a spec is kept, claim-coverage covers tests and moving their citations to claims.
---

# Evidence that cites a requirement

Evidence shows that the running system meets a requirement. It owns its links to requirement IDs; the requirement never
lists its evidence. For judging any test, use the `review-evidence` skill; this skill adds what is specific to citing a
requirement.

**What cites a requirement** depends on whether the repository [keeps a
spec](../claim-coverage/SKILL.md#automated-tests-cite-only-the-spec):

| Evidence | The repository keeps a spec | It keeps none |
| --- | --- | --- |
| Outside the [automated tests](../claim-coverage/SKILL.md#automated-tests-cite-only-the-spec), such as a manual accessibility review | Cites the requirement, by this skill | Cites the requirement, by this skill |
| An automated test of what a requirement promises, end-to-end tests and scenarios included | Cites the claims that state it, by the `claim-coverage` skill | Cites the requirement, by this skill |

Where a spec is kept, what a test still cites a requirement for, and no claim it cites states, follows this skill until
[it is moved](../claim-coverage/moving-citations.md).

**The repository wins.** The planning file's `## Requirements` section names where requirement-backed evidence lives,
how it cites an ID (a tag, a description, adjacent metadata) and the addendum with its tool's rules, such as a scenario
runner's tag format, its partial marker and its step folders. Read that addendum before writing evidence. Prefer the
tool's own readable convention over a uniform annotation.

## Start from the accepted requirement

- Assert only what the requirement says **as merged on the default branch**. Fetch the default branch and read the
  requirement there; record the revision. A requirement added or strengthened only on a branch can't justify a new
  assertion: merge the requirement first.
- If you can't reach the default branch, say so and defer the assertions that depend on it. Never assume a local copy
  is current.
- Specs, current code, issue text and reviewer suggestions never stand in for the requirement. They can explain a
  slice; they can't widen the promise.

## Write

- **Every assertion serves a cited requirement.** For each scenario or check, name the condition, the outcome and the
  violation it would catch, and trace each to the requirement's description, a criterion or an approved constraint.
- **Operations expectations cite the same way.** Evidence may cite an operations-expectation ID exactly as it cites a requirement ID, and every rule here applies to it, with the
  `## Operations` root in place of the requirements root.
- **Distinct observations, not permutations.** Choose the cases that show different outcomes. Don't add counts, error
  matrices or examples the requirement doesn't need.
- **Cite precisely.** Add an ID only where the evidence contributes to that requirement. An ID establishes traceability,
  not complete verification.
- **Seams are limits.** Evidence that observes or sets up through a test seam names the seam as a limit, and moves to
  the production path when the seam goes, as `pathable-engineering:plan-verification`'s `test-seams.md` reference says.
- **Partial is honest.** When evidence covers part of a requirement, mark it partial in the tool's convention, with
  what it shows and what it leaves open. Partial evidence must still run and pass; it is never a reason to skip or leave
  steps pending.
- **Undocumented behaviour is a question.** Behaviour worth checking that no requirement states goes to the person as a
  possible requirement, not into the evidence.

## Shared steps and helpers

Read the step definitions, helpers, fixtures and hooks that a scenario uses, not only the scenario. Flag a helper that
asserts something the scenario doesn't name, a hook that makes product assertions during setup, and any canned success.
Reuse a step only when it observes what the scenario claims; reuse never justifies an extra assertion. Before changing a
shared step, check its other callers.

## Report

Report the requirement IDs and the default-branch revision used, what each piece of evidence shows, what remains open,
and the results actually run. Tell apart planned evidence from executed evidence, a discovery or dry run from a real
run, and installed monitoring from monitoring shown to work. Never invent a result.

## Review

In the `orchestrate` loop, skip this section when the profile lists the reviewer: the lead starts it. Otherwise, when
you have written or changed evidence that cites a requirement, start the `formal-specs:acceptance-reviewer` agent with
only these fields, never your reasoning or what you expect.
[reviewer-request](../reviewer-request/SKILL.md#request) defines them.

```text
acceptance-reviewer
base: <the default-branch commit to compare against>
head: none
round: 1
previous: none
since: none
task: <the task file or issue the evidence is for, or none>
files: <the evidence files you wrote or changed, as paths>
locations: <the roots and ID format the person gave when the planning file does not say; or none>
```

When the evidence is already committed, send the commit as `head` and leave `files` out.

Answer each finding with a fix or a reason, and put each question marked `for the person` to the person as written,
before you report the evidence as done. At a requirement problem, stop as the `requirement-problem.md` reference of
`pathable-engineering:orchestrate` says.

New relationships between existing evidence and a requirement become authoritative only when a person approves them in
review; propose them, don't assert them.
