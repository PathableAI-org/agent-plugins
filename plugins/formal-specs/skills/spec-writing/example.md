# Example: room booking

Read when writing a first spec, or to see how the parts fit together.

A small spec to copy from. The app books meeting rooms: teams have members and rooms, a member books a room for a
slot, the booker or a team admin can cancel, and an admin can remove a member. Two members can book the same room at
once, and a member can book while an admin removes them, which is what makes it worth a behaviour model. The
requirements its claims serve are the `requirements:requirement-writing` skill's example.

The spec root, in the location the planning file names, holds the request pipeline, which every feature shares from
the first, and the booking feature's folder. The app has one kind of run, a request, so it has one pipeline,
at the spec root, and no phase folders ([layout.md](layout.md#shapes)):

```text
<spec root>/
  README.md       the index, and the claim map and visible outcomes for the pipeline
  pipeline.md     evidence table and its check (Alloy)
  booking/
    README.md     scope, actors, claim map, visible outcomes, limits
    domain.md     domain model and stored state (Alloy)
    booking.md    behaviour model for requests and removals that race (Quint)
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

## Visible outcomes

| Outcome | Claims | What an outsider sees | Serves |
| --- | --- | --- | --- |
| Not signed in | PIPE-001 | A 401 response | design, visible |
| Unknown tenant | PIPE-001 | A 404 response | design, visible |
| Bad signature | PIPE-002 | A 401 response | design, visible |

- **A code for each failure:** a client tells a request to sign or sign in for (401) from one sent to the wrong host
  (404). Not promised, because no client handles the two differently yet.
````

## booking/README.md

````markdown
# Booking

Members book team rooms for slots. Out of scope: time zones, recurring bookings, room capacity.

## Claim map

| ID | Claim | Shape | Serves | Held by |
| --- | --- | --- | --- | --- |
| BOOK-001 | Two active bookings for one room never overlap | Data, then several actors | REQ-BOOK-002 | domain.md, booking.md |
| BOOK-002 | Only a current member of a room's team ever holds an active booking for it that has not started | Data, then several actors | REQ-BOOK-001 | domain.md, booking.md |
| BOOK-003 | The slot of every booking was valid when it was booked | Data | REQ-BOOK-002 | domain.md, rules.md |
| BOOK-004 | Cancelling a booking twice always has the same effect as cancelling it once | Computation | REQ-BOOK-004 | cancel.md |
| BOOK-005 | A user who is not a current member of a room's team never cancels a booking for it | Computation | REQ-BOOK-004 | domain.md, cancel.md |
| BOOK-006 | Whether a requester is refused never depends on whether the booking is already cancelled | Computation | design, visible | cancel.md |
| BOOK-007 | Every request from a current member of a room's team for a valid slot that overlaps no active booking for the room stores an active booking of that room and slot for that member | Computation | REQ-BOOK-002 | rules.md |
| BOOK-008 | Every request from a current member of a room's team for a slot that is not valid is refused, naming each validity condition the slot breaks | Computation | REQ-BOOK-002 | rules.md |
| BOOK-009 | Every request from a current member of a room's team for a slot that overlaps an active booking for the room is refused, saying that the slot is taken | Computation | REQ-BOOK-002 | rules.md |
| BOOK-010 | Every request to book a room from a user who is not a current member of its team is refused | Computation | REQ-BOOK-001 | rules.md |
| BOOK-011 | Removing a member from a team always cancels each active booking they hold for its rooms that has not started | Computation | REQ-BOOK-001 | rules.md |
| BOOK-012 | Removing a member from a team never cancels a booking that has started | Computation | REQ-BOOK-001 | rules.md |
| BOOK-013 | Every request to cancel a booking succeeds and leaves it cancelled when it comes from the booker, while a current member of the room's team, or from a team admin | Computation | REQ-BOOK-004 | cancel.md |
| BOOK-014 | A team member who is neither the booker nor a team admin never cancels a booking | Computation | REQ-BOOK-004 | cancel.md |
| BOOK-015 | No operation ever deletes a booking or changes its room, slot or booker | Computation | REQ-BOOK-001, REQ-BOOK-002, REQ-BOOK-004 | rules.md |
| BOOK-016 | Only a request to cancel it, or its booker no longer being a member of the room's team, ever cancels a booking | Computation | REQ-BOOK-002 | rules.md |

## Visible outcomes

| Outcome | Claims | What an outsider sees | Serves |
| --- | --- | --- | --- |
| Booked | BOOK-007 | The answer gives the booking's room and slot | REQ-BOOK-002 |
| Booked | BOOK-007 | A 201 response | design, visible |
| Refused: the slot is not valid, whether or not it is also taken | BOOK-008 | A 422 response | design, visible |
| Refused: the slot is valid and taken | BOOK-009 | A 409 response | design, visible |
| Refused: not a current member, for a request to book or to cancel | BOOK-005, BOOK-010 | A 403 response | design, visible |
| Refused: a member who may not cancel the booking | BOOK-014 | A 403 response | design, visible |
| Cancelled, or already cancelled | BOOK-004, BOOK-013 | A 200 response, the same for both | design, visible |

- **The codes for a request to book:** a client tells a booking (201), a request to correct (422), a request to repeat
  for another slot (409) and one that no change of slot helps (403) apart without reading the answer's text. Not
  promised, because the answer's text already tells the member the same.
- **One code for every refusal to cancel:** none of these requesters can change the result, so a client treats them the
  same. Not promised: REQ-BOOK-004 promises only that the booking stays as it was.
- **The same answer for a repeated cancel:** a client that sends a cancel again needs no second case. Not promised:
  REQ-BOOK-004 promises only that the repeat succeeds.

## Limits

- domain.md counts time in quarter hours, so it cannot write a slot off the 15-minute boundary, and it does not store
  when a booking was made; rules.md covers those two parts of BOOK-003. It is checked for 3 of each thing and the first
  31 quarter hours of a day.
- booking.md has 1 room, 2 members and 3 requests in whole hours. It is simulated (5,000 runs of 10 steps), not model
  checked: a sample, not a proof. It does not model a slot that starts between the request and the step that stores the
  booking; rules.md says which time counts.
- cancel.md's table has one instance, so its checks read every row.
- No tool checks what rules.md holds: a reviewer reads its properties and named examples. BOOK-015 and
  BOOK-016 stay there because no action in booking.md deletes or changes a booking, or cancels one in any other way, so
  an invariant about them would only restate the actions.
````

## Glossary entries

- **Slot:** a start time and an end time. The start is included and the end is not.
- **Valid slot:** a slot that meets four validity conditions: it starts before it ends, it lasts at most 4 hours, it
  starts and ends on a slot boundary, which falls every 15 minutes from midnight, and it has not started when a member
  asks for it.
- **Overlap:** two slots for the same room overlap when each starts before the other ends. Back-to-back slots don't.
- **Active booking:** a booking that has not been cancelled, whether or not its slot has started or ended.
- **Started:** a slot, or a booking for it, has started from its start time on, and still has once it ends.
- **Booker:** the member who made a booking, who holds it.
- **Team admin:** a current member of a team who may cancel any booking for its rooms and remove its members.
- **Refused:** a refused request changes nothing that is stored, and its sender is told it was refused.
- **Authenticated:** an authenticated request was sent by a user who has signed in.
- **Tenant-scoped:** a tenant-scoped request may read and change one team's data. No other request reads or changes any
  team's members, rooms or bookings.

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
sig Active in Booking {}
one sig Now { time: one Int }

fun notStarted: set Booking { { b: Booking | b.start > Now.time } }
```

Times are quarter hours from midnight, so 4 hours is 16. The stored data enforces the first two facts, and each becomes
a database constraint. The third depends on the time, so two operations keep it: booking reads membership in the step
that stores the booking, and removing a member cancels their bookings that have not started in the same step.

```alloy
-- BOOK-005: an admin is a current member, so removing one also ends their right to cancel.
fact adminsAreMembers { all t: Team | t.admins in t.members }
-- BOOK-003
fact slotsAreValid { all b: Booking | b.start >= 0 and b.start < b.end and b.end.minus[b.start] =< 16 }
-- BOOK-002
fact futureHoldersAreMembers { all b: Active & notStarted | b.holder in b.room.team.members }
```

Two bookings overlap when they share a room and each starts before the other ends. No other fact stops two
overlapping active bookings, so BOOK-001 is a fact the database must enforce, not an assertion that follows. booking.md checks
that booking keeps it when two requests race. The witness shows the fact still allows back-to-back bookings for one
room.

```alloy
pred overlap[a, b: Booking] { a.room = b.room and a.start < b.end and b.start < a.end }

-- BOOK-001
fact roomExclusion { no disj a, b: Active | overlap[a, b] }

run backToBack { some disj a, b: Active | a.room = b.room and a.end = b.start } for 3 but 6 Int
```

A cancelled booking holds nothing: its slot can be booked again. A booking that has started outlives its holder's
membership, as BOOK-012 needs.

```alloy
run slotReused { some a: Active, b: Booking - Active | overlap[a, b] } for 3 but 6 Int
run startedKept { some b: Active - notStarted | b.holder not in b.room.team.members } for 3 but 6 Int
```

Witness: one user can hold bookings in two teams, which the plan expects.

```alloy
run twoTeams { some u: User, disj b1, b2: Active |
  b1.holder = u and b2.holder = u and b1.room.team != b2.room.team } for 3 but 6 Int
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
# Booking: can racing requests and removals break a booking rule?

Ana and Ben belong to the team that owns room A. Ana's first request and Ben's overlap, the fewest that can race for
one slot. Ana's second starts as her first ends, so a model that refused every second booking would fail the first
observation below, and so that removing her at 10:00 finds one booking started and one not.

The model takes the team and the three valid slots as given. Its state is who is a current member, the time, the stored
bookings and which of them are cancelled.

```quint booking.qnt +=
module booking {
  type Req = { id: int, by: str, room: str, start: int, end: int }
  pure val Requests: Set[Req] = Set(
    { id: 1, by: "Ana", room: "A", start: 9, end: 11 },
    { id: 2, by: "Ben", room: "A", start: 10, end: 12 },
    { id: 3, by: "Ana", room: "A", start: 11, end: 12 },
  )

  var members: Set[str]
  var now: int
  var booked: Set[Req]
  var cancelled: Set[Req]

  val active = booked.exclude(cancelled)

  action init = all {
    members' = Set("Ana", "Ben"),
    now' = 8,
    booked' = Set(),
    cancelled' = Set(),
  }
```

Checking membership, checking that the slot is free and storing the booking are one step, which the database enforces,
so two requests for one free slot cannot both find it free and both be stored (BOOK-001). Requests 1 and 2 show the
settled outcome: whichever is stored first, the other finds the room taken. The model asks and stores in one step, so
`now` there is the time of the request, which the glossary's Valid slot goes by.

```quint booking.qnt +=
  pure def overlap(a: Req, b: Req): bool =
    a.room == b.room and a.start < b.end and b.start < a.end

  action book(r: Req): bool = all {
    not(booked.contains(r)),
    members.contains(r.by),
    r.start > now,
    not(active.exists(b => overlap(b, r))),
    booked' = booked.union(Set(r)),
    cancelled' = cancelled,
    members' = members,
    now' = now,
  }

  action cancel(r: Req): bool = all {
    active.contains(r),
    cancelled' = cancelled.union(Set(r)),
    booked' = booked,
    members' = members,
    now' = now,
  }
```

Removing a member and cancelling their bookings that have not started are one step too, so a request that races the
removal is stored before it, and cancelled with the rest, or finds the membership gone (BOOK-002).

```quint booking.qnt +=
  action remove(u: str): bool = all {
    members.contains(u),
    members' = members.exclude(Set(u)),
    cancelled' = cancelled.union(active.filter(b => b.by == u and b.start > now)),
    booked' = booked,
    now' = now,
  }

  action tick = all {
    now < 12,
    now' = now + 1,
    members' = members,
    booked' = booked,
    cancelled' = cancelled,
  }

  action step = {
    nondet r = Requests.oneOf()
    nondet u = Set("Ana", "Ben").oneOf()
    any { book(r), cancel(r), remove(u), tick }
  }
```

The invariants hold BOOK-001 and BOOK-002. The observations show that some trace reaches two active bookings, and some
trace a started booking whose holder is gone, so neither invariant passes over empty states only. `quint run` reports
how many traces reached each `observation`.

```quint booking.qnt +=
  // BOOK-001
  val noDoubleBooking = active.forall(a => active.forall(b =>
    a.id != b.id implies not(overlap(a, b))))

  // BOOK-002
  val futureHoldersAreMembers = active.forall(b =>
    b.start > now implies members.contains(b.by))

  // Outcome BOOK-001 depends on: two bookings for one room are active at once.
  observation twoActive = active.size() == 2

  // Outcome BOOK-002 depends on: a removed member still holds a booking that has started.
  observation startedKept = active.exists(b => not(members.contains(b.by)))
}
```
`````

## booking/rules.md

````markdown
# Booking rules

## Properties

- BOOK-003, with times in minutes from midnight: a slot is valid when its end is after its start, the difference is
  at most 240, both are multiples of 15 and its start is later than the time of the request.
- Overlap is symmetric: if A overlaps B, then B overlaps A.
- Every valid slot overlaps itself. Back-to-back slots never overlap.
- BOOK-007 to BOOK-010: a booking request is answered from three questions. Whether the slot is valid is judged at the
  time of the request. Membership and whether the slot is free are read in the step that would store the booking. Someone who is not a current member is refused and told only that. A current member is refused with every
  other reason that applies: each validity condition the slot breaks, and that the slot is taken. With no reason to
  refuse, the booking is stored, active and held by the requester.
- BOOK-011, BOOK-012: removing a member cancels exactly the active bookings they hold for that team's rooms whose start
  is later than the moment of removal.
- BOOK-015: cancelling and removing a member only mark a booking cancelled. After any sequence of requests and
  removals, each booking ever stored is still stored with its room, slot and booker.
- BOOK-016: nothing else cancels a booking. It stays active while time passes, while other members book, and while other
  members are removed.

## Named examples

At 08:30:

| Slot | Valid? | Why |
| --- | --- | --- |
| 09:00 to 09:00 | No | Zero length |
| 09:00 to 13:00 | Yes | Exactly 4 hours is allowed |
| 09:00 to 13:15 | No | Over 4 hours |
| 09:10 to 10:00 | No | Not on a 15-minute boundary |
| 08:30 to 09:00 | No | Starts at the moment of the request, so it has started |

At 08:30, room A has one active booking, 09:00 to 10:00, and Ana is a current member of its team.

| Request | Answer |
| --- | --- |
| Ana, 10:00 to 11:00 | Booked: back-to-back is free |
| Ana, 09:30 to 10:30 | Refused: taken |
| Ana, 10:10 to 14:30 | Refused: over 4 hours, not on a slot boundary |
| Ana, 09:30 to 14:00 | Refused: over 4 hours, taken |
| Cleo, never a member, 10:00 to 11:00 | Refused: not a member |

Ana is removed from the team at 10:00. The bookings are for room A unless the table says otherwise.

| Booking | After the removal |
| --- | --- |
| Hers, 09:00 to 09:45 | Kept: ended |
| Hers, 10:00 to 11:00 | Kept: starts at the moment of removal |
| Hers, 11:00 to 11:30 | Cancelled, and still stored with its room, slot and booker |
| Hers, in another team's room, 12:00 to 13:00 | Kept |
| Ben's, 12:00 to 13:00 | Kept: he is still a member |
````

## Growing a second phase

The app then checks its settings once at each process start, which is a second kind of run. Two pull requests bring it
in, as [layout.md](layout.md#phases) says:

1. A refactor moves `pipeline.md` to `request/pipeline.md`, adds `request/README.md` with the PIPE claims and their
   visible outcomes, and changes no claim. `booking/` stays where it is.
2. The feature adds `startup/`, `request/environment.md` for what a request now assumes, and the boundary
   `system/startup_request.md`, whose claims go in the root README. [producers.md](producers.md#example) shows these
   files.
