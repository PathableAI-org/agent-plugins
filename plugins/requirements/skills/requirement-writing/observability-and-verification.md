# Observability and verification plans

## Observability

Every requirement has an Observability section. It states what operators must be able to detect, distinguish, measure
or diagnose for this contract, and those statements are binding acceptance obligations, even though they sit outside
the Acceptance criteria.

- Write the operator's need, such as "an operator can tell an unknown tenant apart from a failure to load a known
  tenant's configuration".
- Leave out metric names, spans, attributes, libraries and dashboards. Engineering design owns those.
- Consider it on purpose. Write `Not applicable` only when no meaningful operational obligation exists.

## Verification Plan

Each requirement owns a high-level plan for the external evidence that would show the contract holds:

- what must be demonstrated, and the intended claim;
- the evidence category, such as behaviour scenarios at the application boundary, a manual procedure, runtime
  observability and alert validation, static analysis of an externally meaningful property, policy as code, an
  infrastructure configuration assessment or a deployed-environment check;
- assumptions, known limits (a configuration check doesn't prove the deployed environment matches it) and open
  verification questions;
- how the observability obligations will be shown.

Leave out unit tests, property tests, test steps, functions and internal module strategies; engineering testing guidance
owns those. When criteria or observability change, revise the plan in the same pull request and name existing evidence
that may no longer support the contract.

## The human waiver

A person may decide that a verification plan is unnecessary or premature. Record it exactly:

```markdown
## Verification Plan

Omitted by explicit maintainer decision.

Reason: <the person's reason>
```

Never invent the reason, and never decide on your own that a requirement is too trivial to need a plan. Respect a
recorded waiver in later revisions and reviews. A waiver establishes neither implementation nor verification.
