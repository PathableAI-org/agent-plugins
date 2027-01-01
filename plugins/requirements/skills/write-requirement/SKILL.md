---
name: write-requirement
description: Lead one change in expected behaviour from a need, a source or an existing requirement to an accepted requirement in a pull request - search, grill, draft, settle product decisions with the person, explain impact, review and open the pull request. Use when a person asks to write, change or retire a requirement of any classification, an operations expectation included.
disable-model-invocation: true
---

# Write a requirement

You are the lead. The person owns what the system must do; you find what exists, ask the questions and write the
contract precisely. Every product decision goes through the person. This skill is the sequence and its stop points; the
method lives in `requirement-writing`.

Before step 1, read the `## Requirements` section of the repository's planning file (`.agents/planning.md`). Without
one, say so in one line and ask the person where requirements live, the ID format and the template. The section also
says which [classifications and options](../requirement-writing/classifications.md) the repository uses; one it leaves
out is off, so do not ask about it. When the person passes an issue, a source or notes, read them as seed: questions to
put to the person, not answers.

## Steps

1. **Search.** Search every active requirement for overlap, conflicts and prerequisites, Git history for the next free
   ID, and the retired folder, when there is one, for supersession, as
   [ids-and-lifecycle](../requirement-writing/ids-and-lifecycle.md) says. Decide with the person whether this is still
   the same promise to the same people (same ID) or a different obligation (new ID).
2. **Grill.** Run `grilling` for the kind `requirement`; it seeds the tree and parks each decision a requirement never
   decides, such as a library or an interface, for its owner. Use `domain-modeling` for the words. Draft nothing from a
   parked decision.
3. **Draft.** Following `requirement-writing`, draft one contract per requirement, in the repository's template. When
   the planning file lists classifications, give the requirement its own, and follow the template, the extra fields and
   the writing guide they name. Ask the person which one only when that is not clear. State every obligation, condition
   and exception in a criterion, and where the repository keeps no spec, give each criterion its
   [ID](../requirement-writing/ids-and-lifecycle.md#criterion-ids). Don't write to an accepted requirement yet. Don't
   ask for or record the history of a decision; the pull request body holds the decisions the person makes.
4. **Decide.** Before the person sees the drafts, apply [the boundary
   test](../requirement-writing/SKILL.md#the-boundary-test) to each criterion: name who would have to be told before it
   changed, restate a criterion that states a mechanism as its outcome, and put one that nobody would have to be told
   about to the person as a design claim for a spec. Then show the drafts. **Stop for the person** on a conflict with an
   accepted requirement, a material ambiguity, a failure policy, a scope or condition the sources don't settle, or any
   change to an established obligation. When the planning file says who relies on each classification, also put to the
   person each criterion that is in the [wrong one](../requirement-writing/classifications.md#which-classification).
   Settle editorial points yourself. Keep drafting what doesn't depend on the answer.
5. **Impact.** For a change to an accepted requirement, tell the person its effect on dependents, the requirements that
   serve it, its Verification Plan when it has one, the evidence that cites it, the tests that cite its criteria and
   other areas, before you edit it. When rules leave its Description, show the person the list that [Rules in an
   accepted Description](../requirement-writing/ids-and-lifecycle.md#rules-in-an-accepted-description) asks for, and
   write the change only once they approve it.
6. **Write.** Once the person has reviewed the drafts and settled every decision, write the files: one per contract,
   named by its ID. Move a file with `git mv`, and stage new files with `git add -N`, so the reviewer sees a move as a
   rename. Retire one as [ids-and-lifecycle](../requirement-writing/ids-and-lifecycle.md#change-replace-or-retire) says:
   `git mv` to the retired folder, or `git rm` when there is none. For a request to draft only, write them to a scratch
   folder outside the repository instead, so the reviewer can still read them. Where the repository keeps no spec and
   the planning file's `## Tests` section says how a pending claim is marked, also mark each new criterion whose code is
   not built, as "Covered" in `claim-coverage` says.
7. **Review.** Start the `requirements:requirements-reviewer` agent with only the request below. Fix what is clearly a
   slip; put anything that changes behaviour, scope or a source to the person.
8. **Open the pull request.** Follow the repository's own branch, commit and pull request rules. The body lists each
   contract and its ID, each retired ID with its reason and any replacement IDs, each rule that left a Description with
   where it went or why it was dropped, the decisions the person made, the evidence that may no longer hold, and open
   questions. Merging it is the acceptance.

A request to create or change a requirement authorizes writing it at step 6. A request to discuss or draft authorizes
only the scratch copy.

## Request to the reviewer

Start it as [running-reviewers](../reviewer-request/running-reviewers.md) says, with only these fields different from
the defaults:

- `head`: `none`.
- `files`: the new or changed requirement files, moved, retired and deleted ones included, or the scratch copies.
- `task`: when a rule left a Description, the person's request and the list they approved, both word for word.

Its findings carry an ID and a severity. Each question marked `for the person` under `escalation` goes to the person as
written.

## Stop points

Stop and ask the person when:

- a product decision is needed (step 4);
- a change to an accepted requirement would affect dependents or evidence, or moves or drops a rule in its Description
  (step 5);
- a reviewer finding would change behaviour, scope or a source;
- the planning file is missing, or a source can't be reached and the draft depends on it.

## After the merge

Delivery planning takes the accepted IDs. A spec, where the repository keeps one, cites them in its claim map. Evidence
that cites them follows `acceptance-evidence`, and automated tests follow `claim-coverage`: where the repository keeps
no spec, they cite the acceptance criteria.
