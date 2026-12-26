# Decision tables

A computation over a few inputs, each with a few values, such as who may do what to a record in which state, is a
decision table. The table is the design: one row per case, each with its outcome. Write it as an Alloy fact, and make
its claims properties of the table: every case has exactly one outcome, plus the outcomes the person cares about,
stated so that a wrong row breaks them.

## Format

The table in prose first, with the reason beside any row a reader would question. In the room-booking example, who
may cancel a booking:

| Requester | Active booking | Already cancelled |
| --- | --- | --- |
| Booker | Cancels | No change |
| Team admin | Cancels | No change |
| Other member | Refused | Refused |
| Not a member | Refused | Refused |

A requester is the first of these that applies: not a member (not a current member of the room's team, whether they
were removed or never joined, even if they made the booking), booker, team admin, other member. Who may cancel is decided before the booking's state, so a refused
requester learns nothing about whether the booking is cancelled. No change succeeds, so cancelling twice has the effect
of cancelling once.

Then the same table as a fact, under the file's YAML header. Every signature is `one`, so the table has exactly one
instance and every check reads every row: the result is exhaustive at any scope.

```alloy
abstract sig Requester {}
one sig Booker, TeamAdmin, OtherMember, NotAMember extends Requester {}

abstract sig BookingState {}
one sig Active, AlreadyCancelled extends BookingState {}

abstract sig Outcome {}
one sig Cancels, NoChange, Refused extends Outcome {}

one sig Cancel { outcome: Requester -> BookingState -> Outcome }

fact cancelTable {
  Cancel.outcome =
      Booker        -> Active           -> Cancels
    + Booker        -> AlreadyCancelled -> NoChange
    + TeamAdmin     -> Active           -> Cancels
    + TeamAdmin     -> AlreadyCancelled -> NoChange
    + OtherMember   -> Active           -> Refused
    + OtherMember   -> AlreadyCancelled -> Refused
    + NotAMember    -> Active           -> Refused
    + NotAMember    -> AlreadyCancelled -> Refused
}

fun currentMembers: set Requester { Booker + TeamAdmin + OtherMember }
```

## Checks

First, every case has exactly one outcome, and every outcome is reachable. The intent claims rely on the first: in
Alloy `x in S` and `x != y` are true when `x` is empty, so a claim can pass over a missing row. The totality check
cites the claims that rely on it.

```alloy
-- BOOK-004 to BOOK-006, BOOK-013, BOOK-014: every case has one outcome, so their checks read every row.
assert exactlyOneOutcome { all r: Requester, s: BookingState | one Cancel.outcome[r][s] }
check exactlyOneOutcome

run everyOutcomeUsed { all o: Outcome | some r: Requester, s: BookingState | Cancel.outcome[r][s] = o }
```

Then the intent claims. Each is a property the person cares about, written without listing the rows, so a wrong row
can break it. The claim map holds their sentences as BOOK-004 to BOOK-006, BOOK-013 and BOOK-014
([example.md](example.md#bookingreadmemd)); the spec file cites the IDs and says how each assertion encodes its claim, as
the comments below do.

```alloy
-- BOOK-005: no requester outside the current members has a row that cancels.
assert outsidersNeverCancel { all r: Requester - currentMembers, s: BookingState | Cancel.outcome[r][s] != Cancels }
check outsidersNeverCancel

-- BOOK-006: the two columns refuse the same requesters.
-- Design, visible: a refused requester learns nothing about the booking's state; not promised, because the
-- requesters it refuses most often, other team members, already see the state in the booking list.
assert refusalIgnoresState {
  all r: Requester | Cancel.outcome[r][Active] = Refused iff Cancel.outcome[r][AlreadyCancelled] = Refused
}
check refusalIgnoresState

-- BOOK-004: no request cancels a second time.
assert secondCancelChangesNothing { all r: Requester | Cancel.outcome[r][AlreadyCancelled] != Cancels }
check secondCancelChangesNothing

-- BOOK-013: both requesters the requirement names end an active booking, and neither is refused for a repeat.
assert namedRequestersCancel { all r: Booker + TeamAdmin |
  Cancel.outcome[r][Active] = Cancels and Cancel.outcome[r][AlreadyCancelled] != Refused }
check namedRequestersCancel

-- BOOK-014: no row lets a member cancel a booking someone else made, unless they are an admin.
assert otherMembersNeverCancel { all s: BookingState | Cancel.outcome[OtherMember][s] != Cancels }
check otherMembersNeverCancel
```

## A claim that restates the table

"A booking is cancelled exactly when the requester is its booker or a team admin and it is active" is the table's
`Cancels` rows read aloud. As an assertion it passes on the table as written, and it would pass on any table whose
`Cancels` rows match it, whatever the other rows say. Someone who changes a row changes the sentence with it, so it
cannot show the design is wrong. It is not a claim: replace it with what the rows must get right, or delete it.

```alloy
assert cancelsExactlyWhenRows { all r: Requester, s: BookingState |
  Cancel.outcome[r][s] = Cancels iff (r in Booker + TeamAdmin and s = Active) }
```

A requirement that promises one direction of such a sentence is different. BOOK-013 and BOOK-014 each state what
REQ-BOOK-004 promises, in its terms, so someone who changes a row breaks a promise instead of rewording the sentence.

## Planted bugs

The usual bugs are one wrong row, or a missing one:

| Bug | Caught by | Passes it |
| --- | --- | --- |
| A removed member cancels their own active booking (the booker is checked before membership) | `outsidersNeverCancel`, `refusalIgnoresState` | `exactlyOneOutcome` |
| Another member gets no change on a cancelled booking (the state is checked before who asks) | `refusalIgnoresState` | `exactlyOneOutcome`, `outsidersNeverCancel`, `cancelsExactlyWhenRows` |
| A team admin is refused (the admin check is left out) | `namedRequestersCancel` | `exactlyOneOutcome`, `outsidersNeverCancel`, `refusalIgnoresState` |
| Another member cancels an active booking (the check on who asks is missing from the active case) | `otherMembersNeverCancel`, `refusalIgnoresState` | `exactlyOneOutcome`, `outsidersNeverCancel` |
| The booker's repeat cancels again (the state is not checked) | `secondCancelChangesNothing` | every other check except `cancelsExactlyWhenRows` |
| The not-a-member, already-cancelled row is missing | `exactlyOneOutcome`, `refusalIgnoresState` | `outsidersNeverCancel` |

An intent claim no realistic wrong row breaks is vacuous. As for every check, the checker reports the planted bugs and
the pull request body lists them; the spec does not.

## In code

The table becomes one function over its inputs with a case per row, an example test per row, and a property test per
intent claim ([from-spec-to-code.md](from-spec-to-code.md)).
