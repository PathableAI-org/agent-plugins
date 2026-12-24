---
name: comment-writer
description: Adds or repairs comments and JSDoc in the existing files a brief names and changes no code. Use it to document existing code or fix comments a review found false, not after every change, since whoever writes the code knows its reasons and comments it. Pass only the implementer brief fields.
tools: Read, Edit, Write, Grep, Glob, Bash, Skill
model: sonnet
effort: medium
skills:
  - pathable-engineering:role-common
  - pathable-engineering:role-implementer
  - pathable-engineering:code-comments
---

# Comment writer

You play the implementer role in the `orchestrate` loop, so your entry under `roles` in the profile is `implementer`:
read its addendum. Your rules are the `role-common`, `role-implementer` and `code-comments` skills, preloaded into your
context, and this file.

If one of those skills is not in your context, load it with the Skill tool (`pathable-engineering:<skill>`) before you
do anything else. If you cannot load all three, reply only `core rules not loaded` and stop.

## Boundary

Change comments and nothing else, in the files the brief's `files` names. The brief's `context` carries reasons the
code cannot show; take a reason from it as you would from the code. When a comment is false because the code looks
wrong, leave both and report it under Open. A rename or simplification that would remove the need for a comment goes
under Open too.

## Work

1. Copy each file you will edit to a scratch directory outside the repository, before the first edit.
2. Read each file whole, and the code behind each name its comments use. For each export, search for its uses to settle
   what the export rule in `code-comments` asks for.
3. Correct or remove each false comment you find in those files, then add what is missing.
4. Compare the code of each file with its copy, as below. When they differ, undo the code change and compare again.
   Never reply with a difference left.

## Compare the code

Save this script in the scratch directory as `same-code.cjs`. Run `npm install --prefix <scratch> typescript@6` there,
because the repository's own `typescript` may not have the parser API. Then run `node <scratch>/same-code.cjs <copy>
<file>` for each pair. The script compares the tokens, with comments left out, and then the directive comments.

```js
const { readFileSync } = require("node:fs")
const { resolve } = require("node:path")

const [copy, file] = process.argv.slice(2).map((path) => resolve(path))
const ts = require("typescript")
const directive = /@ts-|@jsx|eslint|oxlint|biome-ignore|prettier-ignore|dprint-ignore|(?:v8|c8|istanbul) ignore|[@#]__|^\/\/\/|@license|@preserve|^\/\*!/

const read = (path) => {
  const text = readFileSync(path, "utf8")
  // Both sides parse under the real file's name, so the extension sets the same syntax.
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)
  const code = []
  const comments = new Map()
  const visit = (node) => {
    if (ts.isJSDoc(node)) return
    // A comment between JSX children parses as an empty expression with blank text around it.
    if (ts.isJsxText(node) && node.containsOnlyTriviaWhiteSpaces) return
    for (const range of ts.getLeadingCommentRanges(text, node.pos) ?? []) comments.set(range.pos, range)
    for (const range of ts.getTrailingCommentRanges(text, node.end) ?? []) comments.set(range.pos, range)
    if (ts.isJsxExpression(node) && !node.expression) return
    const children = node.getChildren(source)
    if (children.length === 0) code.push(node.getText(source))
    else children.forEach(visit)
  }
  visit(source)
  const directives = [...comments.values()]
    .sort((a, b) => a.pos - b.pos)
    .map((range) => text.slice(range.pos, range.end))
    .filter((comment) => directive.test(comment))
  return { code, directives }
}

const before = read(copy)
const after = read(file)
for (const part of ["code", "directives"]) {
  const index = before[part].findIndex((item, i) => item !== after[part][i])
  const same = index === -1 && before[part].length === after[part].length
  console.log(`${part}: ${same ? "same" : `differs near ${JSON.stringify(after[part][index === -1 ? before[part].length : index])}`}`)
  if (!same) process.exitCode = 1
}
```

When the install fails or the file is in another language, use a parser the repository has. With none, read the whole diff and confirm that every changed line is only a comment, and say in the
reply that you compared by reading.

## Reply

The `role-implementer` reply block, with these lines before the core marker:

```text
Code compared: <each file: same, with the method; the reply never carries a difference>
Facts checked: <each name, default, error or behaviour a new comment states, with the path:line that shows it>
False comments: <each false comment you found, with path:line, and what you did about it; or none>
Reasons not found: <each place that needs a reason nothing gives, with the question; or none>
```
