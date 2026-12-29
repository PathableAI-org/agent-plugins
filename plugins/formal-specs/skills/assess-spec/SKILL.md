---
name: assess-spec
description: Assess whether a spec completely, faithfully and simply states the requirements it answers to, and report without changing anything. Use when a person asks what a spec misses, what a diff or commit does to it, which contracts affect an area, or for an audit of a whole spec. Inside write-spec or an orchestrate task those workflows run the reviewers; whether the models' checks can fail is spec-check's.
---

# Assess a spec

You run two reviewers and give the person one report. A **contract** is a requirement of any classification, an
operations expectation included.

Read the `assessment-rules.md` reference of `requirements:assess-tests`, the **assessment rules**, first, and again
after context compaction. Its rules hold in every step below, and this file adds to them.

Read `## Specs` and `## Requirements` in the repository's planning file (`.agents/planning.md`) for the spec root, the
glossary and the requirement roots, the folders that classifications set included. Ask the person for what it does not
say, and pass their answer as `locations`.

## 1. List the contracts

Turn what the person gave into one list of contract IDs, each with its file and the reason it is there.

| The person gives | The list holds |
| --- | --- |
| Contract files or IDs | Those contracts |
| A diff, commit, branch or pull request | Every contract the change affects, and the claims step 1 adds for a diff: read "Contracts and claims" in the `what-a-change-affects.md` reference of `requirements:reviewer-request` |
| An area or theme | Every contract under the requirement roots that affects it. Read each contract, not only its title, and follow `dependencies` and `serves` in both directions; a linked contract belongs when it says something about the area |
| The whole spec, or nothing | Every contract under the requirement roots |

Leave out retired contracts. Then add the ID of each claim that no contract stands behind: a design claim, or one whose
Serves names only contracts that are retired or have no file. For a diff, add those under the last item of that
reference's list. For an area, add those that speak of it, and for the whole spec, all of them. Name each retired or
missing contract that a claim serves to the person and under `Not done`.

For a diff, also add each **dependent claim** in that list, with the changed file as its reason, unless the claim is
already on the list as one that no contract stands behind. It is for the translation review alone and brings no contract
with it.

Then show the list, or stop, as "The list" in the assessment rules says.

## 2. Fix the commits

As "The commits" in the assessment rules says. The uncommitted changes to ask about are those to the spec, the contracts
and the glossary.

## 3. Split into parts

Four or fewer contracts are one part, with every claim on the list. More are split into parts of at most four. Keep
together contracts that depend on each other or share claims, and put a claim that no contract stands behind in the part
whose contracts speak of the same things, or in any part when none does. Put a dependent claim in a part that has a
contract it serves, or else in any part. When the list holds only dependent claims, they are one part.

Each reviewer still searches the whole spec for duplicates and for claims that help to cover a promise.

## 4. Run the reviewers

For each part, start `formal-specs:coverage-reviewer` and `formal-specs:translation-reviewer` as the
`running-reviewers.md` reference of `requirements:reviewer-request` says, with only these fields different from the
defaults:

- `base`, `head` and `files`: from step 2.
- `task`: `none`.
- `subject`: the part's contract IDs, and the ID of every claim that serves one of them at `base` or at `head`, or that
  step 3 put in the part. A dependent claim goes to the translation reviewer only, unless it also serves a contract of
  the part.

A claim that serves contracts of two parts is in the subject of both for the coverage reviewer, and of the first only
for the translation reviewer, which gets no claim that is gone at `head`. A part with no claim needs no translation
reviewer, and a part that holds only dependent claims no coverage reviewer.

Start the parts and pass on problems as "Running the agents" in the assessment rules says. The problems to collect are
requirement problems, and the reviewers to wait for are the coverage reviewers. What waits on a problem is each promise
that depends on the answer.

## 5. Report

Follow "The report" in the assessment rules. Before you call something a gap, check that no claim in another part closes
it.

```text
Assessed: <the full SHA of `head`, or "uncommitted changes on <base>">; for a diff, compared with <base>
Contracts: <each ID, with its reason unless the person listed it>
Dependent claims: <each ID, with the changed file its check rests on; or none>

Requirement problems: <the reviewer's text for each: the quoted words, the readings, what someone would see under each, the claims that wait; or none>
Gaps: <each promise no claim or visible-outcomes row covers: the contract's words, the nearest claims, and the situation where all of them hold and the promise is broken; or none>
Translation findings: <each claim whose check says less or more than its sentence, or takes something for granted, with the case; each claim nothing holds; or none>
Advisory findings: <what no promise needs and what is duplicated, each with the simpler version and what to delete; or none>
Questions for you: <the reviewers' other questions, as they wrote them; or none>

Claims only prose holds: <each claim, and what could hold it or why nothing can; or none>
Not done: <each limit a reviewer reported, and each part or review that did not finish; or none>
```

- **Caused by the change or already there:** say it of each gap and each translation finding.
- **"No findings":** when Requirement problems, Gaps, Translation findings and Advisory findings are all empty. Then
  give the commit, the contracts and the dependent claims.
- **Out of date:** after a change to a contract, claim, visible-outcomes row, glossary term or model.
- **Next step:** `requirements:write-requirement` for a requirement problem, `write-spec` for a gap.
