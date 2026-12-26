# Example: room booking

Four requirements for the imaginary room-booking app that the `spec-writing` example also uses. Teams have members and
rooms; a member books a room for a slot; an admin can remove a member. The ID format here is `REQ-<AREA>-<NNN>`, which
keeps requirement IDs apart from spec claim IDs such as `BOOK-001`; use the planning file's format. These are the
requirements that example's claim map serves.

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
active booking for that room overlaps it, and the member is told which room and slot they booked. A slot must be
considered valid if all of the following are true:

- it starts before it ends;
- its length is at most the maximum slot length, 4 hours;
- it starts and ends on a slot boundary, which falls every 15 minutes;
- it has not started yet when the member asks for it.

A slot that fails any of these is invalid. An invalid slot is refused, and the member is told every condition it breaks.
When the slot overlaps an active booking, the request is refused and the member is told the slot is taken. When two
members ask for overlapping slots at the same time, at most one succeeds.

## Rationale

Members plan meetings around a booking. Two active bookings for one room at one time send two groups to the same room,
and the member who booked second has no warning.

## Acceptance criteria

1. A current member who asks for a free, valid slot in a team room gets a booking that holds that room for that slot,
   and is told the room and the slot.
2. A request for a slot that overlaps an active booking for the same room is refused, and the member is told the slot
   is taken.
3. When two requests for overlapping slots in one room arrive together, at most one booking results.
4. Back-to-back slots, where one ends as the next starts, do not overlap.
5. A request for a slot that is not valid is refused, and the member is told every validity condition it breaks.

## Verification Plan

- Behaviour scenarios at the application boundary for criteria 1, 2, 4 and 5: a free slot, an overlapping slot,
  back-to-back slots, and one invalid slot for each validity condition.
- Criterion 3 needs concurrent requests. A scenario that sends two requests at once shows only one interleaving; the
  design's race is the spec's to check. Limit: a passing scenario does not prove every interleaving.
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

Only a current member of a room's team holds an active booking for that room that has not started yet. When a team
admin removes a member from a team, every booking that member holds for that team's rooms and that has not
started yet is cancelled. Bookings that have already started or ended are kept for history. The removed member can no
longer book that team's rooms.

## Rationale

A removed member who keeps future bookings blocks rooms they no longer have a right to, and can still see when the
team meets.

## Acceptance criteria

1. A request from someone who is not a current member of a room's team to book that room is refused.
2. After a member is removed, none of their bookings for the team's rooms that had not started remains active.
3. Their bookings that had started or ended are kept.
4. A booking the member makes while their removal is happening is refused or cancelled with the rest.

## Verification Plan

Omitted by explicit maintainer decision.

Reason: membership removal is not built yet; the plan will be written with the first delivery that touches it.
````

## REQ-BOOK-004

````markdown
---
id: REQ-BOOK-004
classifications:
  - Functional
dependencies:
  - REQ-BOOK-001
---

# A booking can be cancelled

## Description

The member who made a booking and every admin of the room's team can cancel it, for as long as they are current members
of that team. No one else's request cancels it. A cancelled booking is no longer active, so its slot is free again.
When one of them cancels a booking that is already cancelled, the request succeeds and nothing changes.

## Rationale

Plans change, and a room held for a meeting that will not happen is lost to the team. An admin can free a room when the
member who booked it is away. Two people may cancel the same booking, or one person may try twice, and neither should
have to work out what a failure means.

## Acceptance criteria

1. When the member who made an active booking, or an admin of the room's team, cancels it, it is no longer active.
2. When either of them cancels a booking that is already cancelled, the request succeeds and nothing changes.
3. A cancel request from anyone else, a removed member who made the booking included, leaves the booking as it was.

## Verification Plan

- Behaviour scenarios at the application boundary: one for each criterion and kind of requester. Limit: they do not
  show two cancel requests arriving together.
````

## REQ-AUTH-001

````markdown
---
id: REQ-AUTH-001
classifications:
  - Security
---

# Only signed-in users reach a team's data

## Description

A request reads or changes a team's data only when the user who sent it has signed in. A team's data is its members,
rooms and bookings.

## Rationale

Who meets, where and when is private to a team, and nothing about a request that no one signed in for says which team it
may see.

## Acceptance criteria

1. A request from someone who has not signed in reads none of a team's data and changes none of it.

## Verification Plan

- A behaviour scenario at the application boundary for each kind of request that reads or changes a team's data, sent
  without signing in.
````

Points to notice: criterion 3 of REQ-BOOK-002 and criterion 4 of REQ-BOOK-001 are outcomes a member would have to be
told about before they changed, so they belong here. How the design guarantees them (one atomic step, the order of
removal and cancellation) belongs in the spec. The waiver in REQ-BOOK-001 records the person's reason; an agent never supplies one. None of the four has a
Sources section: no architecture decision record, regulation or further reading is needed to read them, and the
decisions behind them stay in the pull requests that merged them.
