---
name: rule-writing
description: Use when writing or reviewing a sentence that constrains what may be true - a requirement's acceptance criterion or definition, a spec claim, a glossary definition that classifies, or a rule sentence in agent guidance - to put it in a fixed sentence form and check it for ambiguity. Sentence patterns only; formal-specs:spec-writing, requirement-writing and domain-modeling still own what each document holds.
---

# Writing rules

Patterns for sentences that constrain what may be true. The approach follows RuleSpeak, Ronald G. Ross's method for
business rules; the wording and examples here are our own.

The document's own style guide wins where it sets a wording: spec claims keep "every", "never" and "always"
(`formal-specs:spec-writing`), and requirement acceptance criteria stay outcome statements (`requirement-writing`).

## When the forms apply

- A **rule** removes a freedom: something must or must not be true. It takes the forms below.
- In agent guidance, a present-tense statement ("A plugin never links to another repository") is a rule that keeps
  its shape. Apply checks 5 to 7 in [pairs.md](pairs.md) to it, not the keywords.
- A **step** in a procedure or skill ("Read the planning file first") stays an imperative. Do not rewrite steps as
  rules.
- An **outcome statement** says what follows when someone does something or an event occurs ("the request is refused,
  and the member is told why"), even when it limits the result ("at most one request succeeds"). Every acceptance
  criterion is one, also when it states what someone finds to hold at any moment ("no record carries a member's name").
  It keeps its shape: no rule keyword and no form.
  [Checks for an outcome statement](#checks-for-an-outcome-statement) says what applies.

## Checks for an outcome statement

Every check in [pairs.md](pairs.md) applies to an outcome statement except these six, which only fit a rule:

- one keyword: rule or advice (4);
- subject first (11);
- singular subject (12);
- actor subjects scrutinized (13);
- numeric threshold, numeric subject (14);
- states, not processes (24).

["If" or "when"](#if-or-when), [Exceptions](#exceptions) and the list rules in [pairs.md](pairs.md#tabulation) apply
too. A deadline in an outcome statement is a named period or time, as in the Deadline form, without "must".

## Checks for a requirement

In a requirement, neither a criterion nor a definition takes the checks for embedded thresholds (21) and embedded
conditions (23), and a deadline may state its period without a name. "Naming" in `requirement-writing` says which
numbers and conditions get one there. Every other document keeps both checks.

## Sentence forms

Each rule has one rule keyword, "must" or "only". Each piece of advice has one advice keyword, "may" or "need not".
Start with the subject.

| Kind | Template | Example |
| --- | --- | --- |
| Required | `A <term> must <fact>.` | A shipment must name its carrier. |
| Disallowed | `A <term> must not <fact>.` | The loan count of a library member must not exceed the loan limit. |
| Conditionally allowed | `A <term> may <fact> only if <condition>.` | A grant may be paid out only if its final report is approved. |
| Computed | `The <result> of a <term> must be computed as <formula>.` | The gross pay of a timesheet must be computed as the sum of its worked hours times the hourly rate. |
| Derived | `A <term> must be considered <new term> if <condition>.` | A course section must be considered full if its enrolment count equals its seat count. |
| Deadline | `A <term> must <fact> within <named period> of <event>.` or `A <term> must <fact> by <time>.` | A damage report must be answered within the response period of its receipt. |
| Action on event | `The <procedure> must be performed for a <term> when <event>.` | The handover checklist must be performed for a hangar slot when an aircraft leaves it. |
| Advice: allowed | `A <term> may <fact>.` | A team may register more than one home ground. |
| Advice: not required | `A <term> need not <fact> if <condition>.` | A delivery need not carry a signature if it is left in a parcel locker. |

- A derived rule defines its term for exactly the cases its condition covers. Where a reader could take it as one-way,
  also state that a case outside the condition is not that term.
- "May … if" without "only" is advice and says nothing about the other cases. Write "may … only if" for a rule.
- The period in a deadline is a named term, and its value is stated separately: The response period must be 2 working
  days.
- A word that names one specific value rather than a kind of thing goes in quotes: a 'priority' label.
- Many conditions go in a list introduced by "the following" with a threshold: "any of", "all", "exactly one of",
  "at least n of", "at most n of". [pairs.md](pairs.md#tabulation) has the list rules.

## "If" or "when"

"If" states a condition that holds or not at any moment. "When" marks the instant of an event. Use "when" only for an
event, such as a request arriving, and "if" for a standing condition, such as a slot being taken.

## Exceptions

- **One exception** goes at the end of the sentence as "unless" with one condition. The text also says what happens in
  that case: A library loan must be returned by its due date unless it is on hold. A library loan on hold must be
  returned by its hold date.
- **Several exceptions** become a list ("unless any of the following is true") or, when more than one sentence uses
  them, a named term.

## Guardrails

- **Widening is a question.** Removing a "when" or a create, update or delete verb usually makes a rule cover more
  events than before. Ask the person whether the wider rule is meant; never rewrite it silently.
- **New terms get a home.** A rule that names a condition, threshold or list (checks 21 and 23, or a derived list) makes
  a new term. It goes in the glossary, as the `domain-modeling` skill says, unless the document's own style guide gives
  it another place, as `requirement-writing` does for a term that only one requirement uses.

## Reviewing

Decide each sentence's kind, then run it through the checks in [pairs.md](pairs.md) that apply to that kind. Report a
failure by the check's name, or by the heading of the section above that it breaks, with the sentence and a rewrite in
the "after" shape. A check that needs judgment is a question for the person when the right
rewrite depends on what they meant.
