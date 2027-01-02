# IDs and lifecycle

Read when giving a requirement its ID, or searching, changing or retiring one. Shared by the `requirement-writing`,
`write-requirement`, `claim-coverage` and `reviewer-request` skills.

## IDs

- Use the format the planning file names for the requirement's classification, or else for every requirement. It is
  typically a prefix, an area token and a three-digit number.
- Keep the area tokens already allocated. Add a new token only when no existing area owns the obligation, and say so
  to the person.
- Never reuse an ID, even one whose file is gone. Templates allocate no ID.
- A new requirement takes the number after the highest that its area has ever used, starting at `001`. The files do not
  show that number once a requirement has been deleted, so [find it in Git history](#the-next-free-id).
- Name the file by the ID alone. Keep the ID when the file moves.

### The next free ID

Search the file names in the history of the default branch, under every [requirement
root](classifications.md#the-requirement-roots). For the IDs `REQ-BOOK-<NNN>`, where the default branch is `main`:

```sh
git fetch origin main
git log --format= --name-only --no-renames origin/main -- <each requirement root> | sed 's|.*/||; s|\.md$||' | grep -xE 'REQ-BOOK-[0-9]+' | sort -V | tail -1
```

The search reports no error when it misses IDs:

- **A shallow clone** lacks part of the history. Run `git fetch --unshallow` first.
- **A root that has moved** keeps its earlier history under its old path. Add each earlier path after `--`, and the
  retired folder when it is outside the roots.
- **A wrong path or format** gives an empty result. Only a new area has no used ID.

## Criterion IDs

Only a repository that [keeps no spec](../claim-coverage/SKILL.md#what-a-claim-is) gives its acceptance criteria IDs.

- The ID is the requirement's ID, a dot and a number, such as `REQ-BOOK-005.3`, unless the planning file gives another
  format. It is [written out](format.md#acceptance-criteria-without-a-spec) at the start of the criterion.
- A criterion keeps its ID when it is reworded or moved within the list, and also when its meaning changes while it is
  the same promise to the same people. A different obligation gets a new ID, and so does a criterion that moves to
  another requirement.
- Never reuse an ID, even one whose criterion is gone. A new criterion takes the number after the highest that its
  requirement has ever used, starting at `1`. For `REQ-BOOK-005`, where the default branch is `main`:

  ```sh
  git log -p --format= --no-renames origin/main -- <each requirement root> | grep -oE 'REQ-BOOK-005\.[0-9]+' | sort -Vu | tail -1
  ```

  What [The next free ID](#the-next-free-id) says about results that miss IDs holds here too.
- Criteria that have only list numbers so far take those numbers as their first IDs.

## Discovery

The file system is the index; keep no separate list of requirements. Before writing, search the whole active tree for
overlapping obligations, conflicts and prerequisites, not just the area you expect to own it. Skip templates,
documentation written for people and the folders the planning file marks to skip. Include the retired folder, when there
is one, when checking supersession and dependencies.

## Dependencies

Check every dependency: it must exist, must not be retired, and must not form a cycle. A cross-area dependency is fine;
a hidden cross-area implication is something to point out in review.

## Change, replace or retire

- **Change:** the requirement stays the same promise to the same people, so it keeps its ID, also when its meaning
  changes. A booking limit that goes from 4 hours to 6 is a change.
- **Replace:** a different obligation, or a promise to different people, takes over. The new requirement gets a new ID,
  and the old one is retired.
- **Retire:** the obligation no longer holds, or another requirement replaces it. The body of the pull request that
  retires it gives the ID, the reason and any replacement IDs. What happens to the file depends on the planning file:
  - **with a retired folder,** move the file there, keeping its ID and content, and record the reason and any
    replacement IDs in it. Each replacement links back to the retired ID;
  - **with none,** delete the file. No requirement links to it or lists it as a dependency, a replacement included.

Agents may propose retirement. Only a person decides it, and only a person authorizes deleting the file of a requirement
that is not being retired, or one in the retired folder.

## Rules in an accepted Description

An accepted requirement may state rules in its Description. Each one is part of the contract until a change moves it,
also when no criterion states it. A change to the requirement moves each of these, and may leave the others where
they are:

- a rule whose sentence the change would otherwise reword;
- where the repository keeps no spec, a rule that no criterion states.

A change that moves any rule goes in this order:

1. **List** every obligation, condition, exception, definition and limit in the sentences that leave the Description,
   before you edit the accepted file. A draft in a scratch worktree, as `write-requirement` makes, is not that file.
2. **Give each one its result:**
   - **moved,** with the criterion, definition, limit or glossary entry that states it from now on. When that text
     covers fewer cases or promises less, reword it or add a criterion first;
   - **dropped,** with the reason.
3. **Stop for the person,** who approves the list, each rule moved and each one dropped. Dropping a rule changes what is
   promised, also when it looks like a repetition.
4. **Put the approved list** in the body of the pull request.
