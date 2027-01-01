# Example: room booking

Four requirements for the imaginary room-booking app that the `formal-specs:spec-writing` example also uses. Teams have
members and rooms; a member books a room for a slot; an admin can remove a member. The ID format here is
`REQ-<AREA>-<NNN>`, which keeps requirement IDs apart from spec claim IDs such as `BOOK-001`; use the planning file's
format. These are the requirements that example's claim map serves.

The planning file of this app lists the classifications Functional and Security and turns the Verification Plan on. In a
repository that does neither, the same files have no `classifications` field and no Verification Plan section. The app
keeps a spec. In a repository that keeps none, each criterion has a written-out ID in place of its list number
([Acceptance criteria without a spec](format.md#acceptance-criteria-without-a-spec)).

More than one requirement, or a requirement and the spec, use these terms, so the app's glossary defines them:

- **Slot:** a start time and an end time. The start is included and the end is not.
- **Valid slot:** a slot that meets four validity conditions: it starts before it ends, it lasts at most 4 hours, it
  starts and ends on a slot boundary, which falls every 15 minutes from midnight, and it has not started when a member
  asks for it.
- **Overlap:** two slots for the same room overlap when each starts before the other ends. Back-to-back slots don't.
- **Active booking:** a booking that has not been cancelled, whether or not its slot has started or ended.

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

Members of a team rely on booking its rooms for their meetings, and on a booked room being theirs for the slot.

## Rationale

Members plan meetings around a booking. Two active bookings for one room at one time send two groups to the same room,
and the member who booked second has no warning.

## Acceptance criteria

1. When a current member of a team asks to book one of the team's rooms for a valid slot that overlaps no active booking
   for that room, the member gets a booking that holds that room for that slot, and is told the room and the slot.
2. When a current member of a team asks to book one of the team's rooms for a slot that overlaps an active booking for
   that room, the request is refused, and the member is told that the slot is taken.
3. When two requests for overlapping slots in one room arrive together, at most one booking results.
4. No request is refused because the requested slot starts as another slot ends, or ends as another slot starts.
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

A team and its admins rely on the team's rooms being held for its current members, and on the record of past meetings
staying as it was.

## Rationale

A removed member who keeps future bookings blocks rooms they no longer have a right to, and can still see when the
team meets. Bookings that have started are the team's history.

## Definitions

- A booking must be considered upcoming if its slot has not started.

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
5. The holder of each active upcoming booking is a current member of the team that the booked room belongs to.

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

Members and team admins rely on giving up a room that is no longer needed, so that others can book it.

## Rationale

Plans change, and a room held for a meeting that will not happen is lost to the team. An admin can free a room when the
member who booked it is away. Two people may cancel the same booking, or one person may try twice, and neither should
have to work out what a failure means.

## Definitions

- A user must be considered entitled to cancel a booking if all of the following are true:
  - the user is a current member of the booked room's team;
  - the user is at least one of the following:
    - the member who made the booking;
    - an admin of that team.

## Acceptance criteria

1. When an entitled user asks to cancel an active booking, the booking is no longer active, and no later request to book
   its room is refused because of it.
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

Members of a team rely on the team's data being private.

## Rationale

Who meets, where and when is private to a team, and nothing about a request that no one signed in for says which team it
may see.

## Definitions

- A record must be considered part of a team's data if it is any of the following:
  - one of the team's members;
  - one of the team's rooms;
  - a booking of one of the team's rooms.

## Acceptance criteria

1. A request from someone who is not signed in reads none of a team's data and changes none of it.

## Verification Plan

- A behaviour scenario at the application boundary for each kind of request that reads or changes a team's data, sent
  without signing in.
````

Points to notice: each Description names who relies on the contract and what they get, and every obligation, condition
and exception is in a criterion. Upcoming, entitled to cancel and a team's data are each defined in the one requirement
that uses them. REQ-BOOK-002 has no Definitions section, because the glossary holds every term it uses. Criterion 3 of
REQ-BOOK-002 and criterion 4 of REQ-BOOK-001 are outcomes a member would have to be told about before they changed, so
they belong here. How the design guarantees them (one atomic step, the order of removal and cancellation) belongs in the
spec. The waiver in REQ-BOOK-001 records the person's reason; an agent never supplies one. None of the four has a
Sources section: no architecture decision record, regulation or further reading is needed to read them, and the
decisions behind them stay in the pull requests that merged them.
