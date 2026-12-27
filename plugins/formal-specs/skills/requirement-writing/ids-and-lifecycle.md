# IDs and lifecycle

Read when giving a requirement its ID, or searching, changing or retiring one. Shared by the `requirement-writing` and
`write-requirement` skills.

## IDs

- Use the format the planning file names, typically a prefix, an area token and a three-digit number.
- Keep the area tokens already allocated. Add a new token only when no existing area owns the obligation, and say so
  to the person.
- Before allocating, search active **and** retired requirements. Allocate the next number after the area's highest,
  starting at `001`.
- Never reuse an ID, even a retired one. Templates allocate no ID.
- Name the file by the ID alone. Keep the ID when the file moves or the contract is refined.

## Discovery

The file system is the index; keep no separate list of requirements. Before writing, search the whole active tree for
overlapping obligations, conflicts and prerequisites, not just the area you expect to own it. Skip templates,
documentation written for people and the folders the planning file marks to skip. Include the retired folder when checking IDs,
supersession and dependencies.

## Dependencies

Check every dependency: it must exist, must not be retired, and must not form a cycle. A cross-area dependency is fine;
a hidden cross-area implication is something to point out in review.

## Refine, replace or retire

- **Refine:** the same obligation said better, with the same ID.
- **Replace:** a distinct obligation takes over. The new requirement gets a new ID and links to the one it replaces.
- **Retire:** move the file to the planning file's retired folder, keeping its ID and content, and record the reason
  and any replacement IDs. Replacements link back to the retired ID.

Agents may propose retirement. Only a person authorizes deleting a requirement file permanently.
