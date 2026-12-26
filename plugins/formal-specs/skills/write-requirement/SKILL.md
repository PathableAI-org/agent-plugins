---
name: write-requirement
description: Lead one change in expected behaviour from a need, a source or an existing requirement to an accepted requirement in a pull request - search, grill, draft, settle product decisions with the person, explain impact, review and open the pull request. Use when a person asks to write, change or retire a requirement.
disable-model-invocation: true
---

# Write a requirement

You are the lead. The person owns what the system must do; you find what exists, ask the questions and write the
contract precisely. Every product decision goes through the person. This skill is the sequence and its stop points; the
method lives in `requirement-writing`.

Before step 1, read the `## Requirements` section of the repository's planning file (`.agents/planning.md`). Without
one, say so in one line and ask the person where requirements live, the ID format and the template. When the person
passes an issue, a source or notes, read them as seed: questions to put to the person, not answers.

## Steps

1. **Search.** Search every active requirement for overlap, conflicts and prerequisites, and the retired ones for IDs
   and supersession, as [ids-and-lifecycle](../requirement-writing/ids-and-lifecycle.md) says. Decide with the person
   whether this refines an existing contract (same ID) or is a new obligation (new ID).
2. **Grill.** Run `grilling` for the kind `requirement`; it seeds the tree and parks each decision a requirement
   never decides, such as an operator need, for its owner. Use `domain-modeling` for the words. Draft nothing from a
   parked decision.
3. **Draft.** Following `requirement-writing`, draft one contract per requirement, in the repository's template. Don't write to an accepted requirement yet. Don't ask for or record the history of a
   decision; the pull request body holds the decisions the person makes.
4. **Decide.** Before the person sees the drafts, apply [the boundary
   test](../requirement-writing/SKILL.md#the-boundary-test) to each criterion: name who would have to be told before it
   changed, restate a criterion that states a mechanism as its outcome, and put one that nobody in the test's first two
   rows would have to be told about to the person as a design claim for a spec. Then show the drafts. **Stop for the
   person** on a conflict with an accepted requirement, a material ambiguity, a failure policy, a scope or condition the
   sources don't settle, or any change to an established obligation. Settle editorial points yourself. Keep drafting
   what doesn't depend on the answer.
5. **Impact.** For a change to an accepted requirement, tell the person its effect on dependents, the operations
   expectations that serve it, the verification plan, the evidence that cites it and other areas, before you edit it.
6. **Write.** Once the person has reviewed the drafts and settled every decision, write the files: one per contract,
   named by its ID. Move or retire a file with `git mv`, and stage new files with `git add -N`, so the reviewer sees a
   move as a rename. For a request to draft only, write them to a scratch folder outside the repository instead, so the
   reviewer can still read them.
7. **Review.** Start the `formal-specs:requirements-reviewer` agent with only the request below. Fix what is clearly a
   slip; put anything that changes behaviour, scope or a source to the person.
8. **Open the pull request.** Follow the repository's own branch, commit and pull request rules. The body lists each
   contract and its ID, the decisions the person made, the evidence that may no longer hold, and open questions.
   Merging it is the acceptance.

A request to create or change a requirement authorizes writing it at step 6. A request to discuss or draft authorizes
only the scratch copy.

## Request to the reviewer

Pass only these fields, never your reasoning, the conversation or what you expect.
[reviewer-request](../reviewer-request/SKILL.md#request) defines them.

```text
requirements-reviewer
base: <the default-branch commit to compare against>
head: none
round: 1
previous: none
since: none
task: <the issue the person passed, or none>
files: <the new or changed requirement files, as paths, moved and retired ones included, or the scratch copies>
locations: <the roots, ID format and template the person gave when the planning file does not say; or none>
```

Its findings carry an ID and a severity. Each question marked `for the person` under `escalation` goes to the person as
written.

## Stop points

Stop and ask the person when:

- a product decision is needed (step 4);
- a change to an accepted requirement would affect dependents or evidence (step 5);
- a reviewer finding would change behaviour, scope or a source;
- the planning file is missing, or a source can't be reached and the draft depends on it.

## After the merge

Delivery planning takes the accepted IDs. A spec, where the repository keeps one, cites them in its claim map. Evidence
that cites them follows `acceptance-evidence`, and automated tests in a repository that keeps a spec follow
`claim-coverage`.
