# Example: room booking

A small spec to copy from. The app books meeting rooms: teams have members and rooms, a member books a room for a
slot, the booker or a team admin can cancel, and an admin can remove a member. Two members can book the same room at
once, which is what makes it worth a behaviour model.

The spec folder holds five files, in the location the planning file names:

```text
booking/
  README.md     scope, actors, claim map, decisions, limits
  domain.md     domain model and stored state (Alloy)
  pipeline.md   evidence table and its check (Alloy)
  booking.md    behaviour model for the double-booking race (Quint)
  rules.md      properties and named examples
```

The glossary entries go in the repository's glossary, not in the spec folder.

## README.md

````markdown
# Booking

Members book team rooms for slots. Out of scope: time zones, recurring bookings, room capacity.

## Claim map

| ID | Claim | Shape | Serves | Held by |
| --- | --- | --- | --- | --- |
| BOOK-001 | Two active bookings for one room never overlap | Data, then several actors | REQ-BOOK-002 | domain.md, booking.md |
| BOOK-002 | Only a current member of a room's team holds an active booking for it | Data, then several actors | REQ-BOOK-001 | domain.md; removal race open |
| BOOK-003 | A slot starts before it ends, lasts at most 4 hours and sits on 15-minute boundaries | Computation | REQ-BOOK-002 | rules.md |
| BOOK-004 | Cancelling a booking twice has the same effect as cancelling it once | Computation | REQ-BOOK-004 | rules.md |
| PIPE-001 | A request never becomes tenant-scoped without first being authenticated | Order | REQ-AUTH-001 | pipeline.md |
| PIPE-002 | Every handler accepts evidence that some path from a raw request produces | Order | design | pipeline.md |

## Decisions

- **D1.** The availability check and the insert are one atomic step, which the database enforces (BOOK-001). Forced by
  the trace in booking.md: both requests check, both find the slot free, both insert.

## Limits

- Time is whole hours or small integers. Models use 1 room, 2 or 3 requests, scope 4 in Alloy.
- booking.md was simulated (5,000 runs of 10 steps), not model checked: a sample, not a proof.
- The removal race behind BOOK-002 is not modelled yet. It is the next behaviour model.
````

## Glossary entries

- **Slot:** a start time and an end time. The start is included and the end is not.
- **Overlap:** two slots for the same room overlap when each starts before the other ends. Back-to-back slots don't.
- **Active booking:** a booking that has not been cancelled.

## domain.md

`````markdown
---
title: Booking domain
---

# Booking: what is stored, and what must follow

Users belong to teams, rooms belong to one team, and a booking holds a room for a slot.

```alloy
sig User {}
sig Team { members: set User, admins: set User }
sig Room { team: one Team }
sig Booking { room: one Room, holder: one User, start: one Int, end: one Int }
```

The stored data enforces these facts. Each one becomes a database constraint.

```alloy
fact adminsAreMembers { all t: Team | t.admins in t.members }
fact slotsAreValid { all b: Booking | b.start < b.end }
-- BOOK-002
fact holdersAreMembers { all b: Booking | b.holder in b.room.team.members }
```

Two bookings overlap when they share a room and each starts before the other ends. Without `roomExclusion`, Alloy
finds two overlapping bookings at once: nothing else stops them. The fact means the database must enforce it.

```alloy
pred overlap[a, b: Booking] { a.room = b.room and a.start < b.end and b.start < a.end }

-- BOOK-001
fact roomExclusion { no disj a, b: Booking | overlap[a, b] }
assert noDoubleBooking { no disj a, b: Booking | overlap[a, b] }
check noDoubleBooking for 4
```

Witness: one user can hold bookings in two teams, which the plan expects.

```alloy
run twoTeams { some u: User, disj b1, b2: Booking |
  b1.holder = u and b2.holder = u and b1.room.team != b2.room.team } for 3
```
`````

## pipeline.md

The evidence tables and their Alloy check, exactly as in [evidence-tables.md](evidence-tables.md), under a YAML header.

## booking.md

`````markdown
# Booking: can two requests for one slot both succeed?

Two requests ask for room A at 9:00, the fewest that can race for one slot, and a third asks for 10:00, so a model
that refused every second booking would fail the observation below. The stored bookings are the state.

```quint booking.qnt +=
module booking {
  type Req = { id: int, room: str, hour: int }
  pure val Requests: Set[Req] = Set(
    { id: 1, room: "A", hour: 9 },
    { id: 2, room: "A", hour: 9 },
    { id: 3, room: "A", hour: 10 },
  )

  var booked: Set[Req]

  action init = booked' = Set()
```

D1: checking the slot and storing the booking is one step. The first draft had them as two steps, `check` then
`insert`, and Quint broke BOOK-001 in four steps: both requests checked, both found 9:00 free, both inserted. That
trace forced D1.

```quint booking.qnt +=
  action book(r: Req): bool = all {
    not(booked.exists(b => b.room == r.room and b.hour == r.hour)),
    booked' = booked.union(Set(r)),
  }

  action cancel(r: Req): bool = all {
    booked.contains(r),
    booked' = booked.exclude(Set(r)),
  }

  action step = {
    nondet r = Requests.oneOf()
    any { book(r), cancel(r) }
  }
```

BOOK-001 as an invariant, and a witness: some trace reaches two stored bookings, so the invariant is not passing over
empty states only. `quint run` reports how many traces reached each `observation`.

```quint booking.qnt +=
  // BOOK-001
  val noDoubleBooking = booked.forall(a => booked.forall(b =>
    (a.id != b.id and a.room == b.room) implies a.hour != b.hour))

  // Outcome BOOK-001 depends on: two bookings for one room are stored at once.
  observation twoBooked = booked.size() == 2
}
```
`````

## rules.md

````markdown
# Booking rules

## Properties

- BOOK-003: a slot is valid only if it starts before it ends, lasts at most 4 hours and both times are on 15-minute
  boundaries.
- Overlap is symmetric: if A overlaps B, then B overlaps A.
- Every valid slot overlaps itself. Back-to-back slots never overlap.
- BOOK-004: cancelling an already cancelled booking changes nothing and succeeds.

## Named examples

| Slot | Valid? | Why |
| --- | --- | --- |
| 09:00 to 09:00 | No | Zero length |
| 09:00 to 13:00 | Yes | Exactly 4 hours is allowed |
| 09:00 to 13:15 | No | Over 4 hours |
| 09:10 to 10:00 | No | Not on a 15-minute boundary |
````
