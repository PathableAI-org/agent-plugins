# Verification plans

Read when the `## Requirements` section of the planning file holds the line `Verification Plan: on`.

Without that line, the plan is off, whatever else the section or a template says: a requirement needs no Verification
Plan and no waiver, and no reviewer reports that either is missing. The rest of this file applies only when it is on.

## Verification Plan

Each requirement owns a high-level plan for the external evidence that would show the contract holds:

- what must be demonstrated, and the intended claim;
- the evidence category, such as behaviour scenarios at the application boundary, a manual procedure, runtime
  observability and alert validation, static analysis of an externally meaningful property, policy as code, an
  infrastructure configuration assessment or a deployed-environment check;
- assumptions, known limits (a configuration check doesn't prove the deployed environment matches it) and open
  verification questions.

Leave out unit tests, property tests, test steps, functions and internal module strategies; engineering testing guidance
owns those. When criteria change, revise the plan in the same pull request and name existing evidence that may no
longer support the contract.

## The human waiver

A person may decide that a verification plan is unnecessary or premature. Record it exactly:

```markdown
## Verification Plan

Omitted by explicit maintainer decision.

Reason: <the person's reason>
```

Never invent the reason, and never decide on your own that a requirement is too trivial to need a plan. Respect a
recorded waiver in later revisions and reviews. A waiver establishes neither implementation nor verification.
