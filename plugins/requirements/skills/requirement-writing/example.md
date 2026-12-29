# Example: room booking

Four requirements for the imaginary room-booking app that the `formal-specs:spec-writing` example also uses. Teams have
members and rooms; a member books a room for a slot; an admin can remove a member. The ID format here is
`REQ-<AREA>-<NNN>`, which keeps requirement IDs apart from spec claim IDs such as `BOOK-001`; use the planning file's
format. These are the requirements that example's claim map serves.

The planning file of this app lists the classifications Functional and Security and turns the Verification Plan on. In a
repository that does neither, the same files have no `classifications` field and no Verification Plan section. The app
keeps a spec. In a repository that keeps none, each criterion has a written-out ID in place of its list number, and
every obligation has a criterion ([Acceptance criteria without a spec](format.md#acceptance-criteria-without-a-spec)).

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

When a current member of a team asks to book one of the team's rooms for a slot, the request succeeds if all of the
following are true:

- the slot is valid;
- the slot is free in that room.

When the request succeeds, the member is told which room and slot they booked.

A slot must be considered valid if all of the following are true:

- it starts before it ends;
- its length is at most the maximum slot length;
- all of the following fall on a slot boundary:
  - its start;
  - its end;
- it has not started when the member asks for it.

The maximum slot length must be 4 hours. A time must be considered a slot boundary if the time from midnight to it is a
whole multiple of the slot interval. The slot interval must be 15 minutes. A slot must be considered free in a room if
no active booking for that room overlaps it. A slot must be considered back-to-back with another slot if one of them
ends as the other starts. A slot must not be considered to overlap a slot that it is back-to-back with.

When the member asks for a slot that is not valid, the request is refused, and the member is told every validity
condition that the slot breaks. When the member asks for a slot that overlaps an active booking for the same room, the
request is refused, and the member is told that the slot is taken. When two requests for overlapping slots in one room
arrive together, at most one of them succeeds.

## Rationale

Members plan meetings around a booking. Two active bookings for one room at one time send two groups to the same room,
and the member who booked second has no warning.

## Acceptance criteria

1. A current member of a team who asks for a free, valid slot in one of the team's rooms gets a booking that holds that
   room for that slot, and is told the room and the slot.
2. When a current member of a team asks to book one of the team's rooms for a slot that overlaps an active booking for
   that room, the request is refused, and the member is told that the slot is taken.
3. When two requests for overlapping slots in one room arrive together, at most one booking results.
4. No request is refused because the requested slot is back-to-back with another slot.
5. When a current member of a team asks to book one of the team's rooms for a slot that is not valid, the request is
   refused, and the member is told every validity condition that the slot breaks.

## Verification Plan

- Behaviour scenarios at the application boundary for criteria 1, 2, 4 and 5: a free slot, an overlapping slot,
  back-to-back slots, and one invalid slot for each validity condition.
- Criterion 3 needs concurrent requests: a scenario that sends two requests at once. Limit: a passing scenario shows
  only one interleaving and does not prove every other.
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

A booking must be considered upcoming if its slot has not started. The holder of an active upcoming booking must be a
current member of the team that the booked room belongs to. When an admin of a team removes a member from that team,
every upcoming booking that the member holds for one of the team's rooms is cancelled. A booking of the removed member
that has started by the time of the removal stays as it was, whether or not it has ended. While the removed member is
not a current member of the team, a request from them to book one of the team's rooms is refused.

## Rationale

A removed member who keeps future bookings blocks rooms they no longer have a right to, and can still see when the
team meets. Bookings that have started are the team's history.

## Acceptance criteria

1. A request from someone who is not a current member of a room's team to book that room is refused.
2. After a member is removed from a team, no booking that they held for one of the team's rooms remains active if the
   booking was upcoming at the time of the removal.
3. A booking of the removed member that had started by the time of the removal stays as it was, whether or not it had
   ended.
4. When a member asks to book one of a team's rooms while their removal from the team is happening, exactly one of the
   following happens:
   - the request is refused;
   - the booking that results is cancelled by the removal;
   - the booking that results stays as it was, because it had started by the time of the removal.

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

A user must be considered entitled to cancel a booking if all of the following are true:

- the user is a current member of the booked room's team;
- the user is at least one of the following:
  - the member who made the booking;
  - an admin of that team.

A booking may be cancelled at a user's request only if the user is entitled to cancel it. When an entitled user asks to
cancel an active booking, the booking is cancelled. When a booking is cancelled, it is no longer active and its slot is
free again in its room. When an entitled user asks to cancel a booking that is already cancelled, the request succeeds
and nothing changes.

## Rationale

Plans change, and a room held for a meeting that will not happen is lost to the team. An admin can free a room when the
member who booked it is away. Two people may cancel the same booking, or one person may try twice, and neither should
have to work out what a failure means.

## Acceptance criteria

1. When an entitled user asks to cancel an active booking, the booking is no longer active.
2. When an entitled user asks to cancel a booking that is already cancelled, the request succeeds and nothing changes.
3. A cancel request from anyone who is not entitled to cancel the booking, a removed member who made it included, leaves
   the booking as it was.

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

A request may read or change a team's data only if the user who sent it is signed in. A record must be considered part
of a team's data if it is any of the following:

- one of the team's members;
- one of the team's rooms;
- a booking of one of the team's rooms.

## Rationale

Who meets, where and when is private to a team, and nothing about a request that no one signed in for says which team it
may see.

## Acceptance criteria

1. A request from someone who is not signed in reads none of a team's data and changes none of it.

## Verification Plan

- A behaviour scenario at the application boundary for each kind of request that reads or changes a team's data, sent
  without signing in.
````

Points to notice: criterion 3 of REQ-BOOK-002 and criterion 4 of REQ-BOOK-001 are outcomes a member would have to be
told about before they changed, so they belong here. How the design guarantees them (one atomic step, the order of
removal and cancellation) belongs in the spec. The waiver in REQ-BOOK-001 records the person's reason; an agent never
supplies one. None of the four has a Sources section: no architecture decision record, regulation or further reading is
needed to read them, and the decisions behind them stay in the pull requests that merged them.
