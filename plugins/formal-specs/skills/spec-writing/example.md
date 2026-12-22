# Example: room booking

Read when writing a first spec, or to see how the parts fit together.

A small spec to copy from. The app books meeting rooms: teams have members and rooms, a member books a room for a
slot, the booker or a team admin can cancel, and an admin can remove a member. Two members can book the same room at
once, which is what makes it worth a behaviour model.

The spec root, in the location the planning file names, holds the request pipeline, which every feature shares from
the first, and the booking feature's folder. The app has one kind of run, a request, so it has one pipeline,
at the spec root, and no phase folders ([layout.md](layout.md#shapes)):

```text
<spec root>/
  README.md       the index, and the claim map for the pipeline
  pipeline.md     evidence table and its check (Alloy)
  booking/
    README.md     scope, actors, claim map, limits
    domain.md     domain model and stored state (Alloy)
    booking.md    behaviour model for the double-booking race (Quint)
    cancel.md     decision table for who may cancel (Alloy)
    rules.md      properties and named examples
```

The glossary entries go in the repository's glossary, not in the spec folder.

## Root README.md

````markdown
# Specs

| File | What it describes |
| --- | --- |
| pipeline.md | The evidence every request needs before it reaches a handler |
| booking/ | Members book team rooms for slots |

## Claim map

| ID | Claim | Shape | Serves | Held by |
| --- | --- | --- | --- | --- |
| PIPE-001 | A request never becomes tenant-scoped without first being authenticated | Order | REQ-AUTH-001 | pipeline.md |
| PIPE-002 | Every handler accepts evidence that some path from a raw request produces | Order | design | pipeline.md |
````

## booking/README.md

````markdown
# Booking

Members book team rooms for slots. Out of scope: time zones, recurring bookings, room capacity.

## Claim map

| ID | Claim | Shape | Serves | Held by |
| --- | --- | --- | --- | --- |
| BOOK-001 | Two active bookings for one room never overlap | Data, then several actors | REQ-BOOK-002 | domain.md, booking.md |
| BOOK-002 | Only a current member of a room's team holds an active booking for it | Data, then several actors | REQ-BOOK-001 | domain.md; removal race not modelled |
| BOOK-003 | A slot starts before it ends, lasts at most 4 hours and sits on 15-minute boundaries | Computation | REQ-BOOK-002 | rules.md |
| BOOK-004 | Cancelling a booking twice has the same effect as cancelling it once | Computation | REQ-BOOK-004 | rules.md |
| BOOK-005 | A user who is not a current member of a room's team never cancels a booking for it | Computation | REQ-BOOK-004 | cancel.md |
| BOOK-006 | Whether a requester is refused never depends on whether the booking is already cancelled | Computation | design, visible | cancel.md |

## Limits

- Time is whole hours or small integers. Models use 1 room, 2 or 3 requests, scope 3 in Alloy.
- booking.md is simulated (5,000 runs of 10 steps), not model checked: a sample, not a proof.
- cancel.md's table has one instance, so its checks read every row.
- Not modelled: the removal race behind BOOK-002, where a member is removed while one of their bookings is made.
````

## Glossary entries

- **Slot:** a start time and an end time. The start is included and the end is not.
- **Overlap:** two slots for the same room overlap when each starts before the other ends. Back-to-back slots don't.
- **Active booking:** a booking that has not been cancelled.

## booking/domain.md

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

Two bookings overlap when they share a room and each starts before the other ends. No other fact stops two
overlapping bookings, so BOOK-001 is a fact the database must enforce, not an assertion that follows. booking.md checks
that booking keeps it when two requests race. The witness shows the fact still allows back-to-back bookings for one
room.

```alloy
pred overlap[a, b: Booking] { a.room = b.room and a.start < b.end and b.start < a.end }

-- BOOK-001
fact roomExclusion { no disj a, b: Booking | overlap[a, b] }

run backToBack { some disj a, b: Booking | a.room = b.room and a.end = b.start } for 3
```

Witness: one user can hold bookings in two teams, which the plan expects.

```alloy
run twoTeams { some u: User, disj b1, b2: Booking |
  b1.holder = u and b2.holder = u and b1.room.team != b2.room.team } for 3
```
`````

## pipeline.md

The evidence tables, their failure policy and their Alloy check, exactly as in [evidence-tables.md](evidence-tables.md),
under a YAML header.
Above the tables, one line names the subject, Raw request, and the result, Tenant-scoped or Signed webhook, as
[layout.md](layout.md#pipelines) asks.

## booking/cancel.md

The decision table for who may cancel and its checks, exactly as in [decision-tables.md](decision-tables.md), under a
YAML header, without the restating assertion.

## booking/booking.md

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

Checking that the slot is free and storing the booking are one step, which the database enforces, so two requests
for one free slot cannot both find it free and both be stored (BOOK-001). Requests 1 and 2 show the settled outcome:
whichever is stored first, the other finds 9:00 taken, and one booking for 9:00 is stored.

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

The invariant holds BOOK-001: no two stored requests for one room share an hour. The witness shows some trace reaches
two stored bookings, so the invariant is not passing over empty states only. `quint run` reports how many traces
reached each `observation`.

```quint booking.qnt +=
  // BOOK-001
  val noDoubleBooking = booked.forall(a => booked.forall(b =>
    (a.id != b.id and a.room == b.room) implies a.hour != b.hour))

  // Outcome BOOK-001 depends on: two bookings for one room are stored at once.
  observation twoBooked = booked.size() == 2
}
```
`````

## booking/rules.md

````markdown
# Booking rules

## Properties

- BOOK-003, with times in minutes from midnight: a slot is valid when its end is after its start, the difference is
  at most 240 and both are multiples of 15.
- Overlap is symmetric: if A overlaps B, then B overlaps A.
- Every valid slot overlaps itself. Back-to-back slots never overlap.
- BOOK-004: cancel, applied to an already cancelled booking, succeeds and leaves the stored bookings as they were.

## Named examples

| Slot | Valid? | Why |
| --- | --- | --- |
| 09:00 to 09:00 | No | Zero length |
| 09:00 to 13:00 | Yes | Exactly 4 hours is allowed |
| 09:00 to 13:15 | No | Over 4 hours |
| 09:10 to 10:00 | No | Not on a 15-minute boundary |
````

## Growing a second phase

The app then checks its settings once at each process start, which is a second kind of run. Two pull requests bring it
in, as [layout.md](layout.md#phases) says:

1. A refactor moves `pipeline.md` to `request/pipeline.md`, adds `request/README.md` with the PIPE claims, and changes
   no claim. `booking/` stays where it is.
2. The feature adds `startup/`, `request/environment.md` for what a request now assumes, and the boundary
   `system/startup_request.md`, whose claims go in the root README. [producers.md](producers.md#example) shows these
   files.
