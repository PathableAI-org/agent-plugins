---
name: assess-spec
description: Assess whether a spec completely, faithfully and simply states the requirements and operations expectations it answers to, and report without changing anything. Use when a person asks what a spec misses, what a diff or commit does to it, which contracts affect an area, or for an audit of a whole spec. Inside write-spec or an orchestrate task those workflows run the reviewers; whether the models' checks can fail is spec-check's.
---

# Assess a spec

You run two reviewers and give the person one report. A **contract** is a requirement or operations expectation. Change
no file in the repository, file no issue and post nothing: the report is the whole result, and it is not stored.

Run this in the session the person talks to. A subagent may not be able to start the agents it needs.

Read `## Specs`, `## Requirements` and `## Operations` in the repository's planning file (`.agents/planning.md`) for the
spec root, the glossary and the contracts' roots. Ask the person for what it does not say, and pass their answer as
`locations`.

## 1. List the contracts

Turn what the person gave into one list of contract IDs, each with its file and the reason it is there. When unsure of
a contract, include it and say why, since one left out is never judged.

| The person gives | The list holds |
| --- | --- |
| Contract files or IDs | Those contracts |
| A diff, commit, branch or pull request | Every contract the change affects, from either side: apply each bullet under [Subject](../../agents/coverage-reviewer.md#subject) in the coverage reviewer. In a claim map, only the rows that changed count |
| An area or theme | Every contract under both roots that affects it. Read each contract, not only its title, and follow `dependencies` and `serves` in both directions; a linked contract belongs when it says something about the area |
| The whole spec, or nothing | Every contract under both roots |

Leave out retired contracts. Then add the ID of each claim that no contract stands behind: a design claim, or one whose
Serves names only contracts that are retired or have no file. For a diff, add those whose sentence, model, table, rule
or check the change touches, and those that serve a contract the change retires or deletes. For an area, add those that
speak of it, and for the whole spec, all of them. Name each retired or missing contract that a claim serves to the
person and under `Not done`.

Show the person the list, with the reason for each contract, and go on. **An area stops here** instead: ask whether to assess
all of it, some of it or nothing. Start no reviewer before they answer.

When the list is empty, say so with where you looked, and stop.

## 2. Fix the commits

- **A diff:** `head` is its last commit, and `base` the commit it is compared with: a commit's first parent, or where a
  branch left the default branch.
- **Anything else:** `base` and `head` are both the commit checked out.
- **Uncommitted changes** to the spec, the contracts or the glossary: ask whether they count. When they do, `head` is
  `none`, `base` is the commit they are compared with and `files` lists them.

## 3. Split into parts

Four or fewer contracts are one part, with every claim on the list. More are split into parts of at most four. Keep
together contracts that depend on each other or share claims, and put a claim that no contract stands behind in the part
whose contracts speak of the same things, or in any part when none does.

Each reviewer still searches the whole spec for duplicates and for claims that help to cover a promise.

## 4. Run the reviewers

For each part, start `formal-specs:coverage-reviewer` and `formal-specs:translation-reviewer` with the request below, as
[running-reviewers.md](running-reviewers.md) says. Start every part's reviewers before you act on any reply, so that
every contract is read for clarity first and the person gets the requirement problems together.

```text
base: <from step 2>
head: <from step 2>
round: 1
previous: none
since: none
task: none
files: <only with `head: none`: the uncommitted files>
locations: <what the person gave for the planning file's gaps, or none>
subject: <the part's contract IDs, and the ID of every claim that serves one of them at `base` or at `head`, or that step 3 put in the part>
```

A claim that serves contracts of two parts is in the subject of both for the coverage reviewer, and of the first only
for the translation reviewer, which gets no claim that is gone at `head`. A part with no claim needs no translation reviewer.

**Requirement problems go to the person before the report.** Collect them until every coverage reviewer has made its
first stop, so that all parts' problems arrive together, then pass each on as the reviewer wrote it, with no wording and
no reading of your own. The assessment itself is under way: go on with the blind readers and the report without waiting
for an answer, and list the promises that wait on a problem as waiting. Start no other work until the person says to
continue.

## 5. Report

One report for all parts, in the person's words rather than the reviewers' IDs. Merge a finding that two parts made.
Before you call something a gap, check that no claim in another part closes it.

```text
Assessed: <the full SHA of `head`, or "uncommitted changes on <base>">; for a diff, compared with <base>
Contracts: <each ID, with its reason unless the person listed it>

Requirement problems: <the reviewer's text for each: the quoted words, the readings, what someone would see under each, the claims that wait; or none>
Gaps: <each promise no claim or visible-outcomes row covers: the contract's words, the nearest claims, and the situation where all of them hold and the promise is broken; or none>
Translation findings: <each claim whose check says less or more than its sentence, or takes something for granted, with the case; each claim nothing holds; or none>
Advisory findings: <what no promise needs and what is duplicated, each with the simpler version and what to delete; or none>
Questions for you: <the reviewers' other questions, as they wrote them; or none>

Claims only prose holds: <each claim, and what could hold it or why nothing can; or none>
Not done: <each limit a reviewer reported, and each part or review that did not finish; or none>
```

- Sort by kind, not by the reviewers' severity. For a diff, say of each gap and translation finding whether the change
  caused it or it was already there.
- When the first four lists are all empty, open with "No findings", then give the commit and the contracts all the same.
- The report is out of date for whatever a later change to a contract, claim, visible-outcomes row, glossary term or
  model touches. Say so when the person asks about an earlier one.
- Offer the next step in one line, and take it only when the person asks: `write-requirement` or
  `write-operations-expectation` for a requirement problem, `write-spec` for a gap.
