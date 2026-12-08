# Example: room booking

Two requirements for the imaginary room-booking app that the `formal-specs` example also uses. Teams have members and
rooms; a member books a room for a slot; an admin can remove a member. The ID format here is `REQ-<AREA>-<NNN>`, which
keeps requirement IDs apart from spec claim IDs such as `BOOK-001`; use the planning file's format. These are the
requirements that example's claim map cites as `REQ-BOOK-002` and `REQ-BOOK-001`.

## REQ-BOOK-002

````markdown
---
id: REQ-BOOK-002
classifications:
  - Functional
dependencies:
  - REQ-BOOK-001
---

# A member books a free room slot

## Description

A current member of a team books one of the team's rooms for a slot. The booking succeeds if the slot is valid and no
active booking for that room overlaps it. A slot must be considered valid if all of the following are true:

- it starts before it ends;
- its length is at most the maximum slot length, 4 hours;
- it starts and ends on a slot boundary, which falls every 15 minutes.

A slot that fails any of these is invalid. An invalid slot is refused, and the member is told which condition it breaks.
When the slot overlaps an active booking, the request is refused and the member is told the slot is taken. When two
members ask for overlapping slots at the same time, at most one succeeds.

## Rationale

Members plan meetings around a booking. Two active bookings for one room at one time send two groups to the same room,
and the member who booked second has no warning.

## Sources

- Internal product decision, booking scope, 2026-11-30: one room, one group at a time.

## Acceptance criteria

1. A current member who asks for a free, valid slot in a team room gets a booking that holds that room for that slot.
2. A request for a slot that overlaps an active booking for the same room is refused, and the member is told the slot
   is taken.
3. When two requests for overlapping slots in one room arrive together, at most one booking results.
4. Back-to-back slots, where one ends as the next starts, do not overlap.
5. A request for a slot that is not valid is refused, and the member is told which validity condition it breaks.

## Observability

An operator can tell refused requests for a taken slot apart from bookings that failed for another reason, and can see
how often each happens.

## Verification Plan

- Behaviour scenarios at the application boundary for criteria 1, 2, 4 and 5: a free slot, an overlapping slot,
  back-to-back slots, and one invalid slot for each validity condition.
- Criterion 3 needs concurrent requests. A scenario that sends two requests at once shows only one interleaving; the
  design's race is the spec's to check. Limit: a passing scenario does not prove every interleaving.
- Observability: a manual procedure that triggers a taken-slot refusal and an unrelated failure, and confirms an
  operator can tell them apart.
````

## REQ-BOOK-001

````markdown
---
id: REQ-BOOK-001
classifications:
  - Functional
  - Security
---

# Only current members hold bookings

## Description

Only a current member of a room's team holds an active booking for that room. When a team admin removes a member from a
team, every booking that member holds for that team's rooms and that has not
started yet is cancelled. Bookings that have already started or ended are kept for history. The removed member can no
longer book that team's rooms.

## Rationale

A removed member who keeps future bookings blocks rooms they no longer have a right to, and can still see when the
team meets.

## Sources

- Internal product decision, membership and access, 2026-11-30.

## Acceptance criteria

1. A request from someone who is not a current member of a room's team to book that room is refused.
2. After a member is removed, none of their bookings for the team's rooms that had not started remains active.
3. Their bookings that had started or ended are kept.
4. A booking the member makes while their removal is happening is refused or cancelled with the rest.

## Observability

An operator can see, for each removal, how many future bookings were cancelled.

## Verification Plan

Omitted by explicit maintainer decision.

Reason: membership removal is not built yet; the plan will be written with the first delivery that touches it.
````

Points to notice: criterion 3 of REQ-BOOK-002 and criterion 4 of REQ-BOOK-001 are outcomes an outsider would notice, so
they belong here. How the design guarantees them (one atomic step, the order of removal and cancellation) belongs in the
spec. The waiver in REQ-BOOK-001 records the person's reason; an agent never supplies one.
