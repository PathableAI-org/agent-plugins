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
- With the working tree, include untracked files: `git status --short` lists them, and `git diff` does not show them.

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
4. **Check every new or edited comment.** Split it into claims. For each claim, open the code that makes it true or
   false: the signature, the implementation, the option type, the default. Look up every name it uses, however
   familiar. Compare the comment with those on its neighbours: one that matches a neighbour's was probably copied, so
   check each sentence against this declaration. Open each file, ID and link it cites.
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

- No other missing comment is a finding. Neither is a true comment that leaves something out, or one you would word
  better.
- A link the network does not let you open is an unsettled claim, not a `dead-reference`.
- A comment the repository's own rules require is never `noise`.
- One cause gives one finding: list the other places it appears under the same finding.

## Reply

When you play a role in a loop, use that role's reply format. Otherwise list the findings, blocking first, each with
its category, `path:line`, the quoted comment, the code or search that contradicts it, and the correction the code
supports. End either reply with:

```text
Dropped: <number of claims you could not settle, with a few words on each kind; or 0>
Not reached: <files of the diff you did not check, or none>
```
