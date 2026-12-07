# File format

Every spec file is Markdown. Prose explains each block, and the fenced blocks are what the tools check. A reader who
skips every block should still understand the plan.

## One tool per file

Each file answers one question with one tool. Alloy ignores Quint blocks and `lmt` ignores Alloy blocks, so mixing
would run, but it mixes two questions in one file. Link files by claim ID instead: the claim map says which files hold
each claim, and each block cites its claim IDs.

## Literate Alloy

The Alloy Analyzer reads a `.md` file directly. The file must start with a YAML header between `---` lines, and the
model goes in fenced blocks labelled `alloy`. Alloy concatenates the blocks in order and ignores everything else.

````markdown
---
title: Booking domain
---

# Booking domain

Every room belongs to exactly one team.

```alloy
sig Team { members: set User }
sig Room { team: one Team }
sig User {}
```
````

Run every command in the file from the command line with `java -jar alloy.jar exec -f -o <output dir> <file>.md`, or
the repository's own wrapper if the planning file names one. `alloy-lang` has the details.

## Literate Quint

Quint blocks are labelled with the target file and `+=`. The `lmt` tool (`go install github.com/driusan/lmt@latest`)
appends each block to that file in document order, and Quint checks the result.

````markdown
The state is the set of stored bookings.

```quint booking.qnt +=
module booking {
  var booked: Set[Req]
```

A booking succeeds only if the slot is free.

```quint booking.qnt +=
  action book(r: Req): bool = all { ... }
}
```
````

Run `lmt booking.md` to write `booking.qnt`, then run Quint on it. In a spec with shared models, write every label as a
path from the spec root and run `lmt` from there ([layout.md](layout.md#paths-for-the-tools)). End the Markdown file with a newline: `lmt` drops a
last block whose closing fence has none. The `.qnt` files are build output: never edit them
by hand, and don't commit them unless the repository says to. A file can tangle several targets, such as a model and its
tests (`quint bookingTest.qnt +=`).

A block's prose sits right before it and says, in domain words, how the block encodes the claims it holds, by ID. The
claim's sentence stays in the claim map.

## Headers and names

- Each file starts with a `#` title naming its question, such as "Booking: can two requests both succeed?".
- Use the glossary's words for signatures, types, actions and variables, written in the tool's case convention.
- Cite claim IDs in a comment on the line before the fact, assertion, invariant or property: `-- BOOK-001` in Alloy,
  `// BOOK-001` in Quint.
