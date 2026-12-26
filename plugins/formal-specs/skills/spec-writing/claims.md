# Claims

Read when drafting, changing, retiring or reviewing a claim. Shared by the `spec-writing`, `write-spec` and
`requirement-writing` skills.

A claim is one sentence that must always hold. It is the unit everything else in a spec answers to: a model exists to
check claims, a design reason says how the plan keeps a claim, and development cites claims.

## Format

Each claim is a row in the spec's claim map, in the spec folder's `README.md`:

```markdown
| ID | Claim | Shape | Serves | Held by |
| --- | --- | --- | --- | --- |
| BOOK-001 | Two active bookings for one room never overlap | Data, then several actors | REQ-BOOK-002 | domain.md, booking.md |
```

- **ID:** in the format the planning file's `## Specs` section names. Without one, use an area token and a three-digit
  number. IDs become stable at merge: before it, renumber without leaving a gap; after it, an ID is never reused
  ([The next free ID](#the-next-free-id)). A retired claim leaves the map ([Retiring a claim](#retiring-a-claim)).
- **Claim:** one sentence, in glossary words, with "every", "never" or "always", that says what a violation looks like.
  This is the only place the sentence is written: the files that hold the claim cite its ID, and the pull request links
  the map.
- **Shape:** one of data, order, computation or actors. "Data, then several actors" marks a structure claim that also
  needs a behaviour model (see below).
- **Serves:** the requirement and operations-expectation IDs it supports, when the repository keeps them. A claim
  that serves none is a design claim: write `design`, or `design, visible` ([design claims](#design-claims)). A claim
  that contradicts a requirement or expectation it serves is a stop point: the requirement or expectation changes
  first, or in the same pull request.
- **Held by:** the files that hold it. A claim with no file yet is open, and Limits says so.

## Retiring a claim

A merged claim is retired when it is dropped or when its meaning changes.

- **It leaves the spec.** Its row leaves the claim map, and no spec file names the old ID: every fact, check, witness,
  rule and reason that cites it cites the replacing claim's ID or goes with it. The spec keeps no list of retired
  claims and no pointer from an old ID to its replacement.
- **A changed meaning takes a new ID.** The new claim is an ordinary row of the claim map, with nothing that marks it
  as a replacement.
- **The pull request keeps the record.** The body of the pull request that retires the claim gives the old ID, its
  wording, the reason and any replacement IDs.

A claim reworded before its first merge keeps its ID. One dropped before its first merge is not retired, and the rest
are renumbered to close the gap.

## The next free ID

A merged ID is never reused. A new claim takes the number after the highest ID its area has ever used, which the
claim map alone does not show. Find that number in the git history of the default branch, over the whole spec root,
since a claim can move between folders. For the area token `BOOK`, where the default branch is `main`:

```sh
git fetch origin main
git log -p --format= origin/main -- <spec root> | grep -oE '[A-Z][A-Z0-9-]*-[0-9]+' | grep -xE 'BOOK-[0-9]+' | sort -V | tail -1
```

The second `grep` leaves out longer IDs that end the same way, such as `REQ-BOOK-002`. The search
reports no error when it misses IDs:

- **A shallow clone** lacks part of the history. Run `git fetch --unshallow` first.
- **A spec root that has moved** keeps its earlier history under its old path. Add each earlier path after `--`.
- **A wrong path or area token** gives an empty result. Only a new area has no used ID.

## Design claims

A design claim is where a design decision lives, so it needs no requirement to be written down.

- **It gives its reason.** Beside the check that holds it, one sentence in the present tense says why the design needs
  the claim, as the [decision table example](decision-tables.md#checks) does for BOOK-006.
- **Visible ones are decided.** Apply [the boundary test](../requirement-writing/SKILL.md#the-boundary-test) to the
  claim, and to anything Limits or a rule calls a design choice. When someone in its first two rows would have to be
  told before it changed, the person picks one of two answers:
  - **promise it:** a requirement or operations expectation states it first, and the claim serves that ID;
  - **keep it free to change:** `Serves` reads `design, visible`, and the reason also says why it is not promised.
- **What an outsider sees** for a claim's outcome, such as a response code, is not a claim: it is a row of the
  [visible-outcomes table](visible-outcomes.md), which takes the same two answers.
- **`design` alone** means nobody in those rows would have to be told.
- **A served sentence bounds the claim.** For each ID in Serves, read the accepted text of that requirement or
  operations expectation, its description and acceptance criteria, beside the claim, and ask whether that text
  promises what the claim says, not only which ID the claim serves. What the claim says beyond the text is a visible
  design claim without the boundary test, since a claim that serves a contract already speaks to the people the
  contract is for. Split it off as a claim of its own, and the person picks one of the two answers above for it.
  The claim that remains serves the ID.
- **"Promised" needs a promise.** A reason says a choice is promised, required or guaranteed only when Serves
  cites the requirement or operations expectation that promises it. A reason for a design claim says why the design
  needs it, never that someone was promised it.

## Is it a claim?

| Sentence | Verdict | Why |
| --- | --- | --- |
| Bookings are consistent | No | No violation named |
| The booking table has a unique index on room and slot | No | Implementation, not intent |
| Two active bookings for one room never overlap | Yes | A violation is two overlapping active bookings |
| Booking is fast | No | Performance is out of scope for these tools; put it in the requirements |
| A slot lasts at most 4 hours | Yes | A violation is a stored slot longer than 4 hours |
| A booking is cancelled exactly when the requester is its booker or a team admin and it is active | No | The decision table read aloud: it holds whatever the rows say. Claim what the rows must get right ([decision tables](decision-tables.md)) |
| A user who is not a current member of a room's team never cancels a booking for it | Yes | A violation is a row where a non-member's request cancels |

## Splitting a sentence with two shapes

- "Only members can book, and removed members lose their bookings." Two claims: "only a current member of a room's
  team holds an active booking for it that has not started" (data) and "once a member is removed, none of their future
  bookings stay active" (actors: the removal and a booking can interleave).
- "A webhook is verified before it changes a payment, and a payment is never charged twice." Two claims: an order claim
  for the pipeline, and an actors claim for retries.
- "A slot is valid and free." Two claims: validity (computation) and no overlap (data, then actors).

## Data, then several actors

An Alloy fact describes stored states only. If the stored data cannot enforce a claim by itself, because it depends on
two steps happening together, the claim also needs a behaviour model that shows the operations keep it. The usual sign
is a design that checks something and then writes: two actors can both pass the check. Mark the shape "data, then
several actors" and hold it in both files.

## Accepting claims

Draft claims are proposals. The person accepts, rewords or drops each one before any model is written for it. Show them
as a numbered list with the shape and a one-line violation, and word the question so "yes" accepts the list as shown.
