# Checks, before and after

Read when writing, checking or fixing a sentence with `rule-writing`. Shared by the `rule-writing`,
`requirement-writing` and `formal-specs:spec-writing` skills. [SKILL.md](SKILL.md#checks-for-an-outcome-statement) says
which checks an outcome statement takes, and [which ones a requirement leaves
out](SKILL.md#checks-for-a-requirement).

One pair per check. Each check has a name to cite in a review and the question to ask when the fix depends on what
the person meant.

## What a rule says

### 1. Declarative, not procedural

Ask: what must be true, whatever the steps?

- Before: Check the pallet weight; if it is over the rack limit, move it to the floor zone.
- After: A pallet on a rack must not weigh more than the rack's weight limit.

### 2. One reading

Ask: could two qualified readers apply it differently?

- Before: A late return must be handled appropriately.
- After: A library loan returned after its due date must be charged the late fee.

### 3. Only the what

Ask: is any of this about who enforces it, how, when it is checked or why?

- Before: The front desk checks at check-in that every guest is 18 or over, for insurance reasons.
- After: The guest who holds a hotel reservation must be at least the minimum guest age.

### 4. One keyword: rule or advice

Ask: does this remove a freedom (rule) or only confirm one (advice)?

- Before: A member must and may only book one class per slot.
- After: A gym member must not hold more than one class booking for one time slot.

### 5. No softened or disguised keywords

Ask: is a strength of enforcement hiding in "should", "shall", "is required to" or "is not allowed to"?

- Before: A claim should include the incident date.
- After: An insurance claim must include its incident date.

### 6. No "can"

Ask: does this remove a freedom, or only state what is possible?

- Before: A release can be rolled back.
- After: A software release may be rolled back.

### 7. No emphasis words

Ask: does it hold only at certain times? Then say which. Otherwise drop "always", "at any time", "with no exceptions".

- Before: A restaurant table must always have no more than eight seats at any time.
- After: The seat count of a restaurant table must not exceed the table seat limit.

## Words

### 8. Glossary terms and facts

Ask: which glossary term and fact is this built on?

- Before: A kid must have a guardian on file.
- After: A student under the age of majority must be linked to a recorded guardian. ("student", "guardian" and "age of
  majority" are glossary terms.)

### 9. "Have" only for direct properties

Ask: is this owned by, assigned to, approved by or managed by? Then say that.

- Before: A project must have a reviewer.
- After: A grant project must be assigned to a reviewer.

### 10. No missing facts

Ask: of what, exactly?

- Before: The balance must not be negative.
- After: The balance of a prepaid transit card must not be negative.

## Sentence shape

### 11. Subject first

Ask: what is the rule about? Move the condition to the end.

- Before: If a flight is international, a passenger must hold a passport.
- After: A passenger on an international flight must hold a valid passport.

### 12. Singular subject

Ask: does it apply to each one?

- Before: Referees must be certified.
- After: A referee assigned to a league match must be certified.

### 13. Actor subjects scrutinized

Ask: does it really apply only to this actor, or to the thing itself?

- Before: A nurse must not schedule two appointments for one patient at the same time.
- After: A clinic appointment must not overlap another clinic appointment for the same patient.

### 14. Numeric threshold, numeric subject

Ask: what is being counted or measured?

- Before: A course must not exceed 30.
- After: The enrolment count of a course section must not exceed the section's seat count.

### 15. A complete sentence with a subject

Ask: what term is the subject?

- Before: Max two refunds per order.
- After: The refund count of a customer order must not exceed the order refund limit.

### 16. No imperatives

Ask: can it be read correctly out of context?

- Before: Don't ship hazardous goods by air.
- After: A shipment of hazardous goods must not be sent by air freight.

### 17. Qualifiers attach to one thing

Ask: what does this phrase qualify?

- Before: A volunteer must stay with a camper until finished.
- After: A volunteer must stay with a camper until the camper's activity has ended.

### 18. No and/or chains

Ask: at least one, exactly one or all? Then tabulate ([Tabulation](#tabulation)).

- Before: A loan must be reviewed if it is over the limit or the borrower is new and has no history or a guarantor is
  missing.
- After: A loan application must be reviewed if any of the following is true:
  - its amount exceeds the review limit;
  - the borrower is a new borrower with no credit history;
  - a required guarantor is missing.

### 19. No "etc."

Ask: which term covers the whole set? It is often a missing glossary term.

- Before: Perishables (milk, eggs, etc.) must be stored cold.
- After: A perishable item must be stored in a cold zone. ("perishable item" is defined in the glossary.)

### 20. No "either" or "both"

Ask: what happens when a third condition is added?

- Before: A visitor must show either a badge or a day pass.
- After: A visitor on site must hold at least one of the following:
  - a staff badge;
  - a valid day pass.

## Naming what is embedded

### 21. No embedded thresholds

Ask: does this number appear elsewhere, or change over time? Name it as its own rule.

- Before: A parcel over 30 kg must be sent by freight.
- After: A parcel must be sent by freight if it is a heavy parcel.
  A parcel must be considered a heavy parcel if its weight exceeds the parcel weight limit.
  The parcel weight limit must be 30 kg.

### 22. No embedded calculations

Ask: is there a named result here? Make the computation its own rule with the result as its subject.

- Before: An employee's hours worked minus approved leave must not be under the contracted hours.
- After: The net hours of a pay period must be computed as the hours worked minus the approved leave hours.
  The net hours of a pay period must not be less than the contracted hours.

### 23. No embedded conditions

Ask: does the business have a name for this condition? Name it with a "must be considered … if" rule.

- Before: A player who has two yellow cards in the season and has not served a ban must not be selected.
- After: A player must be considered suspended if the player's season yellow-card count has reached the suspension
  threshold and the player has not served the ban for it.
  A suspended player must not be selected for a match.

### 24. States, not processes

Ask: which events should this cover? Usually every event that could break it.

- Before: A booking must not be updated to a past date.
- After: An active hotel booking must not have a check-in date in the past.

Removing "updated" widens the rule to bookings created with a past date and to bookings left behind as time passes.
Ask the person whether that is meant ([Guardrails](SKILL.md#guardrails)).

## Tabulation

Introduce several conditions with "the following" and a threshold. The threshold says how many bullets must hold:

| Threshold | Meaning |
| --- | --- |
| any of the following | at least one |
| all of the following | every bullet |
| exactly one of the following | one and no more |
| at least n / at most n / exactly n of the following | as written |

List rules:

- The lead-in holds the subject, the one keyword and the threshold. Each bullet reads as a continuation of it.
- Bullets, not numbers or letters: order means nothing. If priority matters, the rule says so.
- Two "musts" in one sentence is a sign the sentence needs a list.
- Move qualifiers from the front of the sentence into the list, so the subject stays short.
- Put text that would follow the list into the lead-in instead.
- Write "all … must not", not "none … must".
- A bullet that itself holds "and" or "or" gets its own nested "the following" list.

Before: A warehouse picker must wear gloves and boots or a full suit in the cold zone and the freezer.

After: A picker in a cold area must wear at least one of the following:

- all of the following:
  - insulated gloves;
  - insulated boots;
- a full cold suit.

A picker must be considered in a cold area if the picker is in any of the following:

- the cold zone;
- the freezer.

### Derive a term instead

When one list appears in more than one rule, or one rule needs two lists, name the list with a derived rule and use
the new term. [Guardrails](SKILL.md#guardrails) says where the new term goes.

- Before: A route must be flown by a senior crew if it is over water, at night, or into a mountain airport. A route
  must carry extra fuel if it is over water, at night, or into a mountain airport.
- After: A route must be considered demanding if any of the following is true:
  - it crosses open water;
  - it is flown at night;
  - it ends at a mountain airport.
  A demanding route must be flown by a senior crew.
  A demanding route must carry reserve fuel.

### Grouping

Several rules with one subject and one keyword may be merged into one list, so they are reviewed together. Keep them
separate when each changes on its own.

- Separate: A recycling pickup must name its address. A recycling pickup must name its bin type.
- Grouped: A recycling pickup must name all of the following:
  - its address;
  - its bin type.
