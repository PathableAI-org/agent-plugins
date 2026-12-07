# Claims

A claim is one sentence that must always hold. It is the unit everything else in a spec answers to: a model exists to
check claims, a decision protects a claim, and development cites claims.

## Format

Each claim is a row in the spec's claim map, in the spec folder's `README.md`:

```markdown
| ID | Claim | Shape | Serves | Held by |
| --- | --- | --- | --- | --- |
| BOOK-001 | Two active bookings for one room never overlap | Data, then several actors | REQ-BOOK-003 | domain.md, booking.md |
```

- **ID:** in the format the planning file's `## Specs` section names. Without one, use an area token and a three-digit
  number. IDs are never reused, and a retired claim keeps its row, marked retired with the date and the reason.
- **Claim:** one sentence, in glossary words, with "every", "never" or "always", that says what a violation looks like.
- **Shape:** one of data, order, computation or actors. "Data, then several actors" marks a structure claim that also
  needs a behaviour model (see below).
- **Serves:** the requirement IDs it supports, when the repository keeps requirements. A claim that serves none is a
  design claim; say so.
- **Held by:** the files that hold it. A claim with no file yet is open, and Limits says so.

## Is it a claim?

| Sentence | Verdict | Why |
| --- | --- | --- |
| Bookings are consistent | No | No violation named |
| The booking table has a unique index on room and slot | No | Implementation, not intent |
| Two active bookings for one room never overlap | Yes | A violation is two overlapping active bookings |
| Booking is fast | No | Performance is out of scope for these tools; put it in the requirements |
| A slot lasts at most 4 hours | Yes | A violation is a stored slot longer than 4 hours |

## Splitting a sentence with two shapes

- "Only members can book, and removed members lose their bookings." Two claims: "only a current member of a room's
  team holds an active booking for it" (data) and "once a member is removed, none of their future bookings stay
  active" (actors: the removal and a booking can interleave).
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
