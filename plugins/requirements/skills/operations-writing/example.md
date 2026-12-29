# Example: room booking

Two operations expectations for the imaginary room-booking app that the `requirement-writing` and
`formal-specs:spec-writing` examples use. The ID format here is `OPS-<NNN>`, which keeps expectation IDs apart from
requirement IDs such as `REQ-BOOK-002` and spec claim IDs such as `BOOK-001`; use the planning file's format. The
planning file of this app gives a classification Operations the folder that holds these files, this ID format, the
fields `area` and `serves` and a Limits section, names this skill as its writing guide, and turns the Verification Plan
on.

## OPS-001

A diagnosis expectation. It carries the operator need behind REQ-BOOK-002: the requirement says what members rely on,
and this file says what operators rely on to support it.

````markdown
---
id: OPS-001
area: Diagnosis
serves:
  - REQ-BOOK-002
---

# Tell a taken slot from a failed booking

## Description

For a booking request that does not result in a booking, an operator can tell which one of the following caused it:

- a refusal because a valid slot is taken;
- a refusal because the slot is not valid, whether or not it is also taken;
- any other cause.

An operator can tell how many booking requests ended in each of these causes, for each room, over a period they choose.

## Rationale

Members see a refusal either way, but the fixes differ. Many taken-slot refusals for one room mean the team needs
another room; a rise in the other causes can mean that the system is broken. An operator who sees only "refused" cannot
tell a busy room from an outage.

## Sources

- Internal product decision, booking scope, 2026-11-30.

## Acceptance criteria

1. For every booking request that does not result in a booking, an operator can tell which one of the following caused
   it:
   - a refusal because a valid slot is taken;
   - a refusal because the slot is not valid, whether or not it is also taken;
   - any other cause.
2. An operator can tell how many booking requests ended in each cause that criterion 1 lists, for each room, over a
   period they choose.
3. No diagnostic record of a booking request carries any of the following:
   - the name of the member who sent the request;
   - the meeting's title.

## Verification Plan

Runtime telemetry check in the local verification mode. Evidence covers a taken slot, an invalid slot and a failure
injected at the store, and shows an operator can tell the three apart from exported telemetry alone. Limit: it shows
the signal leaves a local process, not that a production dashboard displays it.
````

## OPS-002

A deployment expectation with a named limit. It serves no single requirement, so it has no `serves` list.

````markdown
---
id: OPS-002
area: Deployment
---

# Undo a release

## Description

An operator can return every production service to the release that it was running when the latest deploy to production
started, within the rollback time of starting the rollback and with no code change. An operator can tell which release
each production service is running.

## Rationale

A bad release needs a faster fix than a forward change through review and CI. A rollback that needs a schema reversal
is not a fast fix, and an operator who cannot see which release is running cannot tell whether the rollback worked.

## Sources

- Internal decision, release process, 2026-12-01.

## Acceptance criteria

1. An operator can return every production service to the release that it was running when the latest deploy to
   production started, within the rollback time of starting the rollback and using only the release pipeline.
2. No migration has to be reversed for a rollback: every released schema serves the release it ships with and the release
   that this one replaces.
3. An operator can tell which release each production service is running.

## Limits

- Rollback time: 15 minutes.

## Verification Plan

Criteria 1 to 3 are shown by a rollback drill in staging, run by a person across a release that holds a migration, and a
deployed-environment check of the running release. Limits: a drill shows criterion 2 only for the release it
rolls back, and staging does not prove production has the same capacity.
````

Points to notice: no criterion names a span, a metric or a dashboard, and the rollback time is a named term with its
value under Limits. Criterion 3 of OPS-001 limits this diagnosis only; a rule that no signal carries member data would
be a requirement for members. So would "bookings made after a release survive a rollback", since a member would have to
be told before bookings could be lost; OPS-002 would then serve it. The operator need for member removals in
REQ-BOOK-001 would be a third expectation, in its own file.
