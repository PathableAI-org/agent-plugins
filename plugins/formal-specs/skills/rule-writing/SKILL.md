---
name: rule-writing
description: Use when writing or reviewing a sentence that constrains what may be true - a requirement's description or acceptance criterion, a spec claim, a glossary definition that classifies, or a rule sentence in agent guidance - to put it in a fixed sentence form and check it for ambiguity. Sentence patterns only; spec-writing, requirement-writing and domain-modeling still own what each document holds.
---

# Writing rules

Patterns for sentences that constrain what may be true. The approach follows RuleSpeak, Ronald G. Ross's method for
business rules; the wording and examples here are our own.

The document's own style guide wins where it sets a wording: spec claims keep "every", "never" and "always"
(`spec-writing`), and requirement acceptance criteria stay outcome statements (`requirement-writing`).

## When the forms apply

- A **rule** removes a freedom: something must or must not be true. It takes the forms below.
- In agent guidance, a present-tense statement ("A plugin never links to another repository") is a rule that keeps
  its shape. Apply checks 5 to 7 in [pairs.md](pairs.md) to it, not the keywords.
- A **step** in a procedure or skill ("Read the planning file first") stays an imperative. Do not rewrite steps as
  rules.
- An **outcome statement** ("the request is refused, and the member is told why") keeps its shape. Apply the checks in
  [pairs.md](pairs.md) to it, not the keywords.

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
| Action on event | `The <procedure> must be performed for a <term> when <event>.` | The handover checklist must be performed for a hangar slot when an aircraft leaves it. |
| Advice: allowed | `A <term> may <fact>.` | A team may register more than one home ground. |
| Advice: not required | `A <term> need not <fact> if <condition>.` | A delivery need not carry a signature if it is left in a parcel locker. |

- "If" holds at every moment; "when" holds only at the instant of an event. Use "when" only for an action on an event.
- A derived rule defines its term for exactly the cases its condition covers. Where a reader could take it as one-way,
  also state that a case outside the condition is not that term.
- "May … if" without "only" is advice and says nothing about the other cases. Write "may … only if" for a rule.
- A word that names one specific value rather than a kind of thing goes in quotes: a 'priority' label.
- Many conditions go in a list introduced by "the following" with a threshold: "any of", "all", "exactly one of",
  "at least n of", "at most n of". [pairs.md](pairs.md#tabulation) has the list rules.

## Guardrails

- **Widening is a question.** Removing a "when" or a create, update or delete verb usually makes a rule cover more
  events than before. Ask the person whether the wider rule is meant; never rewrite it silently.
- **New terms go to the glossary.** A rule that names a condition, threshold or list (checks 21 and 23, or a derived
  list) makes a new term. Record it as the `domain-modeling` skill says.

## Reviewing

Run each rule sentence through the checks in [pairs.md](pairs.md). Report a failure by the check's name, with the
sentence and a rewrite in the "after" shape. A check that needs judgment is a question for the person when the right
rewrite depends on what they meant.
