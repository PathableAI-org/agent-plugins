---
name: write-requirement
description: Lead one change in expected behaviour from a need, a source or an existing requirement to an accepted requirement in a pull request - search, grill, draft, settle product decisions with the person, review in separate passes that end by shortening the text, get the person's approval and open the pull request. Use when a person asks to write, change or retire a requirement of any classification, an operations expectation included, or to review the terms of every requirement.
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
   decides, such as a library or an interface, for its owner. Use `domain-modeling` for the words, with two
   differences: [Naming](../requirement-writing/SKILL.md#naming) decides which numbers and conditions get a name, and no
   glossary entry is written before step 3, whatever the planning file says about glossary writes. Draft nothing from a
   parked decision.
3. **Draft.** Following `requirement-writing`, draft one contract per requirement, in the repository's template. When
   the planning file lists classifications, give the requirement its own, and follow the template, the extra fields and
   the writing guide they name. Ask the person which one only when that is not clear. State every obligation, condition
   and exception in a criterion, and where the repository keeps no spec, give each criterion its
   [ID](../requirement-writing/ids-and-lifecycle.md#criterion-ids). Don't ask for or record the history of a decision;
   the pull request body holds the decisions the person makes. Work in a **scratch worktree**, made with
   `git worktree add --detach <a folder outside the repository> <the tip of the default branch>`. Every draft, glossary
   entry, move and retirement goes there, and nowhere else until step 7. Move a file with `git mv`, and stage a new one
   with `git add -N`, so that a reviewer sees a move as a rename. Retire one as
   [ids-and-lifecycle](../requirement-writing/ids-and-lifecycle.md#change-replace-or-retire) says: `git mv` to the
   retired folder, or `git rm` when there is none.
4. **Decide.** Apply [the boundary test](../requirement-writing/SKILL.md#the-boundary-test) to each criterion: name who
   would have to be told before it changed, and restate a criterion that states a mechanism as its outcome. Then sort
   each open question:
   - **Ask the person now** whatever decides what is promised: a conflict with an accepted requirement, a material
     ambiguity, a failure policy, a scope or condition that the sources don't settle, a change to an established
     obligation, a criterion that nobody would have to be told about, as a design claim for a spec, and, when the
     planning file says who relies on each classification, a criterion that is in the [wrong
     one](../requirement-writing/classifications.md#which-classification). A rule of an accepted Description that nothing
     in the draft states is one of these too. Ask the question alone, without the drafts.
     Keep drafting what doesn't depend on the answer.
   - **Keep for step 6** each new, renamed or removed term, and each rule that leaves a Description and is still stated
     in full.
   - **Settle** editorial points yourself.
   - **Leave to the spec** a case the contract does not settle, when the answer changes nothing that someone was
     promised.
5. **Review.** Run [the passes](#the-passes) on the drafts until they are [settled](#when-the-drafts-are-settled).
6. **Stop for the person.** They see the drafts once, when the passes are settled, and their approval is the last check.
   Show:
   - the final text of each requirement, and each one retired with its reason;
   - each new, renamed or removed term, and each term whose definition changed. The person approves every one;
   - the list that [Rules in an accepted
     Description](../requirement-writing/ids-and-lifecycle.md#rules-in-an-accepted-description) asks for, when a rule
     left a Description;
   - for a change to an accepted requirement, its effect on dependents, the requirements that serve it, its Verification
     Plan when it has one, the evidence that cites it, the tests that cite its criteria and other areas;
   - each finding that you answered without a fix, with your reason, and each term suggestion that would change another
     requirement or a spec.

   When the person changes the wording, take the changed sentences through the passes as a small edit, then show the
   result.
7. **Write.** Once the person has approved the drafts, bring the approved files from the scratch worktree to the branch:
   one per contract, named by its ID, the glossary, the moves and the retirements. Once they are there, remove the
   worktree with `git worktree remove --force`. Where the repository keeps no spec and the planning file's `## Tests`
   section says how a pending claim is marked, also mark each new criterion whose code is not built, as "Covered" in
   `claim-coverage` says. For a request to draft only, leave the drafts in the scratch worktree and say where it is.
8. **Open the pull request.** Follow the repository's own branch, commit and pull request rules. The body lists each
   contract and its ID, each retired ID with its reason and any replacement IDs, each rule that left a Description with
   where it went or why it was dropped, each new, changed or removed glossary term, the decisions the person made, the
   evidence that may no longer hold, and open questions. Merging it is the acceptance.

A request to create or change a requirement authorizes writing it at step 7. A request to discuss or draft authorizes
only the scratch worktree.

## The passes

Each pass asks one question and works on the text that the earlier ones left. Every pass but Normalize has a context of
its own. [Who reports what](../requirement-writing/who-reports.md) gives each kind of finding to one of them.

| Pass | Question | Who |
| --- | --- | --- |
| 1. Contract | Is this the right promise? | `requirements:requirements-reviewer` |
| 2. Terms | What needs a name, one name or no name? | `requirements:terms-reviewer` |
| 3. Normalize | Is each sentence in a standard form? | You |
| 4. Shorten | Which sentences can go or be shorter? | `requirements:requirement-editor`, one for each requirement |
| 5. Read back | What does this promise? | `requirements:requirement-reader`, two for each requirement |

Which passes run:

- **A new or rewritten requirement:** all five.
- **A small edit,** which changes some sentences of an accepted requirement and leaves the rest: Contract, Shorten and
  Read back, and Terms too when the edit adds or rewords a definition.
- **A retirement alone,** or a file that only moves: Contract.

### Contract and Terms

Start each reviewer as [running-reviewers](../reviewer-request/running-reviewers.md) says, with only these fields
different from the defaults:

- `base`: the commit that the scratch worktree was made from.
- `head`: `none`.
- `files`: each file that the scratch worktree adds, changes, moves or deletes, as its path there.
- `task`: the person's request and each answer they have given, word for word.

Finish Contract before you start Terms. Fix what is clearly a slip, and sort every other finding as step 4 says. Each
question marked `for the person` under `escalation` goes to them as written. Draft each term suggestion you take, and
leave one that would change another requirement or a spec for step 6.

### Normalize

Put each sentence that is new or changed through the checks that [Wording](../requirement-writing/SKILL.md#wording)
names.

### Shorten

Before the first Shorten, keep a second copy of each draft outside the worktree, the **full copy**. From then on the
draft is the **short copy**. Every later change goes in both, except the editor's.

Start a new `requirements:requirement-editor` with only the [reader's text](#the-readers-text) as its prompt. For a
small edit, or after a later change, put `Changed:` under the text, with each new or changed sentence word for word.
Then the editor proposes only for those.

Take a proposal when the promise stays the same. Meaning wins over length. Leave out a proposal that is longer than the
words it replaces, or that adds something.

### The reader's text

The editor and the blind readers see only this:

- the requirement's title and its sections, word for word, without the front matter, Sources, the Verification Plan and
  the open questions;
- under the heading `Glossary`, the entry of each glossary term that the requirement uses, and of each term that those
  entries use.

Add nothing: no path, no other requirement, and no word about the change or the review.

### When the drafts are settled

Contract, Terms, Normalize and Shorten, those of them that run, make one round. When a reviewer has not seen the text as
it now stands, start another round, with its `previous` findings and only the sentences that changed for Normalize and
Shorten.

The rounds end when each reviewer that runs has read the short copy as it stands, has no blocking finding, and has every
other finding fixed or answered with a reason. When a finding is still open after three rounds, put it to the person as
a question, and go on with the answer.

Then read back:

1. Start two new `requirements:requirement-reader` agents for each requirement, one with the full copy as its prompt and
   one with the short copy, each as the [reader's text](#the-readers-text). Tell neither about the other.
2. Compare the two lists by what each promises, not by its words or its place. Each entry of either list needs one in
   the other that holds for the same people, in the same cases and with the same outcome. Check each difference against
   the text, since a reader may have missed a promise that is there.
3. When a promise changed or is missing, undo the cut that caused it, and read the short copy back again with a new
   reader. A cut that you reword instead goes through another round first. When the two copies can't be made to agree,
   put the promise to the person.

The drafts are settled when the lists agree. Nothing changes the wording after that but the person.

When an editor or a reader cannot be started, [that pass was not
done](../reviewer-request/running-reviewers.md#a-review-that-cannot-be-done): say so at step 6.

## Review the terms of every requirement

When the person asks to review the terms, with no requirement to write, run this in place of steps 1 to 5:

1. Start `requirements:terms-reviewer` as [running-reviewers](../reviewer-request/running-reviewers.md) says, with
   `base` and `head` both the tip of the default branch and `subject: every active requirement`.
2. Show the person its suggestions, each with the files it would change, and ask which ones they approve.
3. Draft only the approved ones, in a scratch worktree as step 3 says, in every requirement and every spec that uses the
   term. A change to a spec follows the repository's own rules for specs.
4. Take each changed requirement through the passes as a small edit.

Then go on from step 6, with one pull request.

## Stop points

Stop and ask the person when:

- a question decides what is promised, whoever raised it (step 4);
- the passes are settled, before any file outside the scratch worktree changes (step 6);
- the planning file is missing, or a source can't be reached and the draft depends on it.

## After the merge

Delivery planning takes the accepted IDs. A spec, where the repository keeps one, cites them in its claim map. Evidence
that cites them follows `acceptance-evidence`, and automated tests follow `claim-coverage`: where the repository keeps
no spec, they cite the acceptance criteria.
