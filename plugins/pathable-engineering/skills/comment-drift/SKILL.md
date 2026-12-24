---
name: comment-drift
description: Use when checking a Git diff, a branch or uncommitted work for comments, JSDoc or examples that the change made false or added false, or when asked whether comments still match the code. Checks one change; drift-review wins for slow drift across an area of a repository, and code-comments for writing or repairing comments.
---

# Comment drift

Find the comments a change made false, and the ones it added false. Read-only: report, never fix. The style that new
comments follow is the `code-comments` skill; load it if it is not in your context.

## Subject

A base and a head, or a base and the working tree. Without a base, use the merge base with the default branch, and say
so.

- With a head, read every file as it is at that commit (`git show <head>:<path>`) and search it with
  `git grep <pattern> <head>`. The checkout may hold something else.
- With the working tree, include untracked files: `git status --short -uall` lists each one, and `git diff` does not show them.

"Comment" below means any comment in a source file, JSDoc and the examples in it included. Skip generated and vendored
files, and directive comments.

## Procedure

1. **Read around each hunk.** Read the comments on the enclosing declaration, on its overloads, on the lines beside
   the hunk and at the top of the module, not only the lines the diff shows.
2. **Search for what the diff removed or changed.** From the removed and changed lines, list each old name, string
   value, default, error name, option key and file path. Include a moved or renamed file and a removed export. Search
   every comment in the repository for each one, in the forms a comment would use, such as `Module.name`, a bare name
   and a value written in words. Read each hit: a name that still exists elsewhere is not a finding.
3. **Follow behaviour.** For each function whose behaviour changed (what it returns, throws, orders, defaults, writes
   or waits for), find its callers and read the comments there that describe it.
4. **Check every new or edited comment**, in two passes.
   - **Names and values first.** List every name, option key, quoted value, default, number, file, ID and link the
     comments use, including those in examples and those that sit in a comment about something else. Look each one up
     at its declaration, however familiar: an option value is checked against the option's type, not against the way
     the comment uses it.
   - **Then the claims.** For each sentence, open the code that makes it true or false: the signature, the
     implementation, the callers.

   Compare the comment with those on its neighbours: one that matches a neighbour's was probably copied, so
   check each sentence against this declaration.
5. **Report only what you can prove.** Each finding quotes the comment and the code that contradicts it, or the search
   that finds no target. Drop a claim you cannot settle, and count it.

For a large diff, take the new and edited comments and the removed names first. Say which files you did not reach;
never let the reply suggest they were checked.

## Findings

| Category | Meaning | Severity |
| --- | --- | --- |
| `contradicts-code` | The comment, example or JSDoc says something the code does not do | blocking |
| `dead-reference` | It names an API, file, ID or link that does not resolve | blocking when the diff caused or added it, otherwise advisory |
| `orphaned` | The code it explained moved or is gone | blocking |
| `lost-reason` | The diff deleted a reason and kept the code it explained | advisory |
| `noise` | A new comment restates code or narrates the change | advisory |
| `undocumented-export` | An export the diff adds breaks the [export rule](../code-comments/SKILL.md#exports) | advisory |

- No other missing comment is a finding. Neither is a comment you would word better.
- A comment that holds for the case it describes and leaves out another, such as a rare failure path, is not a finding.
  It is `contradicts-code` only when a reader who relied on the sentence would be wrong about the case it is about.
- A comment on a stub that fails as not implemented states the planned contract. Its behaviour is not a finding; the
  names it uses still are.
- A comment that agrees with the code and conflicts with one of the repository's documents is a question about which
  is right, not a finding. Give both places, under `escalation` where the reply format has it.
- A link the network does not let you open is an unsettled claim, not a `dead-reference`.
- A comment the repository's own rules require is never `noise`, and neither is one plain sentence of JSDoc that the
  export rule asks for.
- One cause gives one finding: list the other places it appears under the same finding.

## Reply

When you play a role in a loop, use that role's reply format. Otherwise list the findings, blocking first, each with
its category, `path:line`, the quoted comment, the code or search that contradicts it, and the correction the code
supports. End either reply with:

```text
Dropped: <number of claims you could not settle, with a few words on each kind; or 0>
Not reached: <files of the diff you did not check, or none>
```
