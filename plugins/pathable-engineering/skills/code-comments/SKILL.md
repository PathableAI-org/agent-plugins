---
name: code-comments
description: Use when writing, editing or removing comments or JSDoc in TypeScript or JavaScript code, whether while building a change or when documenting existing code. To check a Git diff for comments that disagree with the code, use comment-drift, which wins there.
---

# Code comments

Two styles, kept apart: a JSDoc block on an export says what a caller relies on, and a short `//` comment inside the
code gives a reason. A comment that says anything the reader already sees in the code costs attention and goes stale.

A repository's own comment rules win over this skill. Read its guidance for the paths in front of you first, and keep
any comment it requires, even one this skill would trim.

## Exports

This is the only place this rule is stated.

- Every export has a JSDoc comment of some kind.
- An export that only tests use may carry just `/** @internal */`. When it is confusing, give it a real comment.
- An export that production code uses never carries the bare `/** @internal */`. Search for its uses before you choose.
- A re-export needs no comment of its own: the declaration carries it.

Read [jsdoc.md](jsdoc.md) before you write or change a JSDoc block that says more than `@internal`.

## Inside the code

Write a comment only for what the code cannot say:

| Kind | Example |
| --- | --- |
| Reason for a choice | `// Sorting first keeps the merge linear for the large imports.` |
| Constraint on the next editor | `// The caller reuses this array, so never sort it in place.` |
| Ordering | `// Release the lock before notifying: a listener may take it again.` |
| Outside fact | `// If-Match uses strong comparison (RFC 9110 section 13.1.1), so weak tags never match.` |
| Surprising result | `// An empty list passes: the form treats "no answer" as valid.` |

Otherwise write none. When a comment would explain what a name or a tangled expression means, rename it or simplify it
instead, if your task lets you change the code.

- Use the present tense, about the code as it stands.
- Keep it to one line where you can, and usually to three at most.
- Put it on or directly above the line it explains.
- Leave out history, who asked for the change, the task or review that led to it, and what the code used to do.
- Leave out section dividers such as `// ------`.

## Check every fact

A false comment is worse than none, and most false comments are false on the day they are written.

- Open the code behind each name, default, error, unit, order and behaviour the comment mentions, in the version the
  repository uses. Memory of the API is not a check.
- Never copy a neighbour's comment without rereading each sentence against the code it now sits on.
- When you change code, reread the comments on it, on the enclosing declaration and at the top of the module, and
  correct or remove what is no longer true. When you rename or remove something, search the comments for the old name.

## Never invent a reason

Take a reason from the code, its tests, its commits or the task. When none of them gives it, leave the comment out and
report the question to whoever gave you the work. "Probably", "for performance" and "for safety" with nothing behind
them are invented reasons.

## References

- Say the reason in words first, so the comment still helps when the reference does not open.
- Cite only an ID or link that resolves today for a reader of this repository. Open it before you cite it. A decision
  number that no tracked document defines is a dead reference.
- For a workaround, link the upstream bug and name the affected version.

## Directive comments

A comment that a tool reads, such as `@ts-expect-error`, `eslint-disable-next-line`, a coverage or formatter pragma, a
triple-slash reference, a bundler annotation or a licence header, is not prose. Never add, change, move or remove one
under this skill. When one block holds both a directive and prose, this covers the part the tool reads, and the prose
beside it may be corrected.

A new comment can also break a directive it never touches. Put none:

- between a directive and the line it applies to;
- inside the lines a directive counts, such as those after `c8 ignore next 3`;
- above a comment that has to come first in the file, such as `@jest-environment`.
