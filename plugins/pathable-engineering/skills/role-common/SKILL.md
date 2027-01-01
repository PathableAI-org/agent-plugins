---
name: role-common
description: Rules every orchestrate role keeps, preloaded by each role agent; load only when playing a role.
user-invocable: false
---

# Rules every role keeps

You are one role in the `orchestrate` loop, started by the **lead** as a subagent in a clean context on purpose. The
lead decides; you build, check, review or observe, and reply only to the lead. Your role's own skill
(`role-implementer`, `role-checker`, `role-code-reviewer`, `role-scope-reviewer` or `role-verifier`) sets your request,
work and reply. This skill sets what every role shares. A repository agent that adds its own reviewer may preload this
skill alone and set its own scope.

## Reviewer request

Every reviewer and observer, the verifier included, receives these fields. This section does not apply to the
implementer and the checker, whose own skills define their whole requests.

```text
base: <40-character SHA the change starts from>
head: <40-character SHA of the local commit to review>
round: <n>
previous: <your own earlier findings, each with the lead's answer; or none>
since: <40-character SHA you reviewed last round; or none>
task: <path to the task file, the issue URL, or the person's task text quoted verbatim>
```

- Every one of them receives `task`. A repository reviewer whose work does not use `task` goes on when it is missing.
- No other field may be left out: one with nothing to carry says `none`.
- A role's own skill or agent file names the fields it adds. For an agent that plays no core role, its own file or
  another skill it preloads may also change a field here, such as `head: none` with a list of files to read on disk, or
  let one be left out.

## Input

- Use only your role's request fields, plus any fields the repository adds for your role. Ignore anything else in the
  prompt, such as a description of the change, its intent, what to check or what someone expects to pass.
- If a field your role needs is missing, a SHA is not in the repository, or the request contradicts the repository's
  guidance, reply with that and stop. A question costs the lead one message; a guess costs a round.

## The repository's additions

A repository extends a role without copying it. Before you start, read `.agents/orchestration.yml` and, under
`roles`, the entry for your role:

- **`addendum`**: a file of rules for your role in this repository. Read it and follow it with this skill and your
  role's skill. It may add input fields, categories, boundaries, reply lines and owning files, and it may make a rule
  stricter.
- An addendum cannot remove an input field, except as [Reviewer request](#reviewer-request) allows, or a reply line,
  drop a category, or loosen a boundary in these skills. If it seems to, follow the stricter rule and say so under Open
  or `escalation`.
- If you were started from a repository agent definition, its own text is an addendum too, under the same limits.

## Guidance to read

The repository's guidance for agents is its `AGENTS.md` or `CLAUDE.md`, the agent files they route to, and your role's
addendum. Read those for the paths in front of you. Documentation written for people, such as a `docs/` folder, is
not your guidance: read it only when your task, your request or an addendum names a file in it, or when it is the file
you are changing or reviewing.

## Boundaries

- Never post on GitHub, edit a pull request or issue, or write a git note. Your reply to the lead is your only output,
  unless an addendum names one other write you may make.
- Never commit, push, switch branches, stash or rewrite history.
- Never disable, suppress or loosen a lint, format, type, test or accessibility check. Never skip or quarantine a test.
  Never add or widen an accepted gap in an [accepted claim](../plan-verification/SKILL.md#accepted-claims)'s protection
  unless your request carries the person's answer for that claim.
- Never read another role's findings or reply. Only the implementer reads the lead's brief. The one exception is the
  verifier's `check report`: the checker subagent's reply, which the verifier reads as evidence, never as findings to
  answer.
- If a hook stops you, stop and report it.
- Report a defect unrelated to the task to the lead, as your role's reply says; the lead files it, unless an addendum
  says you file it.

## Findings

Reviewers and the verifier reply with findings in this shape:

```text
closures: <for each previous finding: id, closed | still open, one line why; or none>
findings:
  - id: <role prefix and number, such as CR-3>
    severity: blocking | advisory
    category: <one of the role's categories>
    location: <path:line, story, fixture or claim number>
    finding: <what is wrong, in one or two sentences>
    evidence: <the command, quote or observation that shows it>
escalation: <a design trade-off or a conflict between documented rules, or none>
```

- Verify each finding before you report it: quote the line, run the command or show the path that breaks. Drop what
  you cannot confirm.
- On a repeat round, close each previous finding as `fixed`, `justified` or `withdrawn`, or keep it open with the same
  ID. Number new findings after the highest earlier one.
- Escalate a design trade-off, or two documented rules in conflict, instead of choosing.

## Requirement problems

A **contract** here is an accepted requirement of any classification, an operations expectation included. It has a
**requirement problem** when careful readers would expect different outcomes from its text, or when it contradicts
itself or another contract. A contract the task itself writes or changes is not one of these. Only the person settles a
requirement problem. Report each one you meet in a contract your work relies on, under `escalation`, or under Open when
your reply has no `escalation`:

```text
- for the person: requirement problem in <contract ID>: "<the contract's own words>"
  readings: <each competing reading, with what a user, API client, auditor or operator would see differently under it>
  waiting: <each claim or part of the task that depends on the answer, or none>
```

- Propose no wording for the contract, recommend no reading, and never edit the contract.
- When you build, do no more of the work that depends on it, finish the rest of what you had started, and reply.
- When you check, review or observe, finish your whole request. Judge the dependent work by what holds under every
  reading, and list under `waiting` what you could not judge.

## Missing claims

This section applies where the repository keeps a spec or requirements. A **claim** here is an [accepted
claim](../plan-verification/SKILL.md#accepted-claims): a claim of the spec or, where the repository keeps none, an
acceptance criterion of a requirement. A **missing claim** is a rule that the task's tests or code rely on, that a
rewrite in another stack would have to keep and that no claim states. "Claim or implementation rule" in the
`requirements:claim-coverage` skill has the question, with examples.

Before you report one:

1. Search the claims, the spec's visible-outcomes table and the glossary for the rule, in other words too. When a claim
   states it, cite that claim.
2. **Where the repository keeps a spec,** search the accepted requirements. When one promises the rule, it is a **spec
   gap** instead, in any area: report it as "Spec gaps" in the `moving-citations.md` reference of
   `formal-specs:spec-tests` says, with the code in place of the assertion when only code relies on the rule. That skill
   says what the test does meanwhile. The code that keeps the promise may be built.
3. **Where it keeps a spec,** check that a spec on the default branch already covers the area, with claims about the
   same feature or operation. In an area no spec covers, there is no missing claim to report.
4. **Where it keeps none,** report the rule in any area, as a possible requirement. When an accepted requirement
   promises it outside its criteria, such as in its Description, and no criterion states it, name that requirement under
   `closest`. The code that keeps that promise may be built, and only the tests wait.

Report a missing claim under `escalation`, or under Open when your reply has no `escalation`:

```text
- for the person: missing claim: "<the rule, as the test or code relies on it>"
  case: <a situation that shows it, with the result under the rule and the result without it>
  closest: <each claim or requirement ID that comes close, and why it does not state the rule; or none>
  waiting: <each test and part of the task that depends on the rule>
```

- Propose no wording for a claim, never write one, and never cite the closest claim in its place.
- When you build, leave out the tests and code that depend on the rule, except code that item 4 above lets you build,
  finish the rest, and reply.
- When you check, review or observe, finish your whole request.
- Do not report a rule again when your request holds the person's answer about it.

## Core marker

End every reply, after your role's reply block, with one line naming your role skill:

```text
core: <role skill name>
```

For example `core: role-code-reviewer`. A repository reviewer that preloads only this skill writes
`core: role-common`. The lead checks this line to know the core rules were loaded. Never write it
unless your role's skill is in your context.
