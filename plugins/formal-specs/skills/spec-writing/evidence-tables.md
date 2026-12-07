# Evidence tables

An ordering rule such as "authentication comes before tenant resolution" is stated as evidence: tenant resolution needs
something only authentication gives. That wording depends on no language or framework. In code each piece of evidence
becomes a type with one constructor, so the compiler enforces the order ("parse, don't validate").

## Format

Two tables in the pipeline file, then one claim per rule.

| Stage | Needs | Gives |
| --- | --- | --- |
| Authenticate | Raw request | Authenticated |
| Resolve tenant | Authenticated | Tenant-scoped |
| Verify signature | Raw request | Signed webhook |

| Handler | Accepts |
| --- | --- |
| List bookings, Book | Tenant-scoped |
| Payment webhook | Signed webhook |

- **PIPE-001:** a request never becomes tenant-scoped without first being authenticated.
- **PIPE-002:** every handler accepts evidence that some path from a raw request produces.

## Rules

- Each piece of evidence has exactly one stage that gives it. Two stages that give the same evidence are two ways in,
  and each needs its own review.
- A stage needs exactly one piece of evidence. A stage that needs two is two stages, or its input is a pair the table
  names.
- Handlers accept the narrowest evidence they need.
- Evidence proves a step happened, not that what it checked is still true. "The session is still valid when the write
  commits" is a behaviour-model claim, not a table row.

## When to check a table in Alloy

A straight pipeline is checked by reading the table. Check it in Alloy once the pipeline branches: a second entry point
(webhooks, API keys, impersonation, public routes, background jobs) or a stage that can be skipped. Every new entry
point is reviewed against the table, and the Alloy check makes that review mechanical.

The model is the table, with the order claims as assertions over the transitive closure of `needs` to `gives`:

```alloy
abstract sig Evidence {}
one sig Raw, Authenticated, TenantScoped, SignedWebhook extends Evidence {}

abstract sig Stage { needs: one Evidence, gives: one Evidence }
one sig Authenticate extends Stage {} { needs = Raw and gives = Authenticated }
one sig ResolveTenant extends Stage {} { needs = Authenticated and gives = TenantScoped }
one sig VerifySignature extends Stage {} { needs = Raw and gives = SignedWebhook }

abstract sig Handler { accepts: one Evidence }
one sig ListBookings, Book extends Handler {} { accepts = TenantScoped }
one sig PaymentWebhook extends Handler {} { accepts = SignedWebhook }

fun flow: Evidence -> Evidence { ~needs.gives }

-- PIPE-001: no path from Raw to TenantScoped avoids Authenticated.
assert authBeforeTenant { TenantScoped not in Raw.^(flow - (Evidence -> Authenticated)) }
check authBeforeTenant

-- PIPE-002
assert handlersReachable { all h: Handler | h.accepts in Raw.^flow }
check handlersReachable
```

The planted bug for this model is a shortcut stage, such as "tenant from API key", that needs `Raw` and gives
`TenantScoped`. With it added, `authBeforeTenant` must fail. Record that it did.
