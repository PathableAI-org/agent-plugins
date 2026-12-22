# Evidence tables

Read when a spec states an ordering rule, plans a pipeline's stages and failures, or holds a claim about one run over
time.

An ordering rule such as "authentication comes before tenant resolution" is stated as evidence: tenant resolution needs
something only authentication gives. That wording depends on no language or framework. In code each piece of evidence
becomes a type with one constructor, so the compiler enforces the order ("parse, don't validate").

## Format

Two tables in each pipeline's file that every feature adds its rows to. A system has one pipeline per kind of run, and
[layout.md](layout.md#pipelines) says where its file sits. The table defines its stage, evidence and handler names, so
they need no glossary entry, and claims may use them.

| Stage | Needs | Gives | Fails with |
| --- | --- | --- | --- |
| Authenticate | Raw request | Authenticated | Not signed in |
| Resolve tenant | Authenticated | Tenant-scoped | Unknown tenant, naming the host |
| Verify signature | Raw request | Signed webhook | Bad signature, naming the sender |

Failure policy: first failure.

| Handler | Accepts |
| --- | --- |
| List bookings, Book | Tenant-scoped |
| Payment webhook | Signed webhook |

The order claims the tables hold, here PIPE-001 and PIPE-002, are rows of the claim map for the pipeline
([example.md](example.md#root-readmemd)). The pipeline file cites their IDs and does not repeat their sentences.

## Rules

- **The subject is the root evidence.** The first stage needs the subject of the run, invalid states included, and the
  last evidence is the run's result. Both take the names the phase's subject and result files give them.
- **The environment is not evidence.** What every run assumes, a started service included, is a parameter of the whole
  table ([environment](producers.md#environment)): it has no row, and no stage needs or gives it.
- A stage that validates something for the later stages of the same run gives it as evidence, a row like any other.
- Each piece of evidence has exactly one stage that gives it. Two stages that give the same evidence are two ways in,
  and each needs its own review.
- A stage needs exactly one piece of evidence. A stage that needs two is two stages, or its input is a pair the table
  names.
- Handlers accept the narrowest evidence they need.
- Evidence proves a step happened, not that what it checked is still true. "The session is still valid when the write
  commits" is a behaviour-model claim, not a table row.

## Stages and failures

Each stage lists its failure outcomes in the `Fails with` column, each with what it names, and the pipeline's file
states one failure policy under the table. A pipeline that runs once per process start, with a `Note` column for
reasons:

| Stage | Needs | Gives | Fails with | Note |
| --- | --- | --- | --- | --- |
| Validate | Settings | Valid configuration | Invalid configuration, naming each bad setting | Gives the configuration the later stages use |
| Held open: load secrets | | | | Limits: secrets are not modelled |
| Start telemetry | Valid configuration | Started telemetry | Telemetry unavailable, naming the exporter | |
| Start container | Started telemetry | Started container | Port taken, naming the port | Order only: the first log lines reach the exporter |

Failure policy: first failure.

Started telemetry is evidence here, because this run starts it. For a request it is part of the environment, and no
row of the request table names it.

- **Failure policy.** The pipeline's file states its failure policy once: first failure (the run stops at the first
  failing stage) or every independent failure (stages that do not need each other's evidence all run, and every
  failure is reported). Under first failure, the order of stages that do not need each other's evidence decides which
  failure a run reports, so that order is its own question for the person.
- **Order-only edges.** A stage that needs evidence only to fix the order, not to use it, carries the reason beside its
  row.
- **Held-open positions.** A cause the slice leaves out gets a Limits line and a held-open row where its stage would
  run, so a later slice adds the stage without moving the others. A held-open row gives and needs nothing and is not
  in the Alloy model.
- **Where to cut a stage.** A stage boundary is a distinction someone can observe: new evidence a later stage relies
  on, a failure an outsider must tell apart from the others, or a rule another feature owns. Steps with none of these
  between them are one stage.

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

-- PIPE-002. Design: a handler whose evidence no path produces is code no request reaches.
assert handlersReachable { all h: Handler | h.accepts in Raw.^flow }
check handlersReachable
```

A pipeline whose phase has a result file opens it and uses the subject's and the result's signatures as evidence, so
the graph and the result share one name. Such a signature has many atoms, so `needs` and `gives` are sets:

```alloy
module startup/pipeline
open startup/result

one sig ValidConfiguration {}
let Evidence = Configuration + ValidConfiguration + StartedDeployment

abstract sig Stage { needs: some Evidence, gives: some Evidence }
one sig Validate extends Stage {} { needs = Configuration and gives = ValidConfiguration }
one sig StartDeployment extends Stage {} { needs = ValidConfiguration and gives = StartedDeployment }

fun flow: Evidence -> Evidence { ~needs.gives }

-- DEPLOY-002
assert validateFirst { no StartedDeployment & Configuration.^(flow - (Evidence -> ValidConfiguration)) }
check validateFirst for 4

run reachesResult { some StartedDeployment & Configuration.^flow } for 4
```

The planted bug for the first model is a shortcut stage, such as "tenant from API key", that needs `Raw` and gives
`TenantScoped`. With it added, `authBeforeTenant` must fail. The checker reports whether it did, and the pull request
body lists it; the pipeline file does not.

## One run over time

Some claims are about one run over time, such as "after a failure nothing more is established" and "the configuration
never changes once the container has started". The table cannot state them. A temporal Alloy model beside the table
holds them: the table's stages become steps of one run, with `var` fields for what the run holds, and each claim is an
assertion under `always`. Order claims stay in the table, which is simpler and has no step bound.

The model takes Settings as given at the start of a run, and gives a started container with one configuration that
never changes. Its step bound follows `alloy-lang`'s Mutable state and time section: 5, above the 3 stages of the
longest run. A stuttering step lets a finished run loop.

```alloy
abstract sig Evidence {}
one sig Settings, ValidConfiguration, StartedTelemetry, StartedContainer extends Evidence {}

abstract sig Stage { needs: one Evidence, gives: one Evidence }
one sig Validate extends Stage {} { needs = Settings and gives = ValidConfiguration }
one sig StartTelemetry extends Stage {} { needs = ValidConfiguration and gives = StartedTelemetry }
one sig StartContainer extends Stage {} { needs = StartedTelemetry and gives = StartedContainer }

sig Configuration {}
one sig Run {
  var held: set Evidence,
  var failed: lone Stage,
  var configuration: lone Configuration
}

pred ready[s: Stage] { no Run.failed and s.needs in Run.held and s.gives not in Run.held }

-- Validate hands on the configuration the later stages use.
pred succeed[s: Stage] {
  ready[s]
  Run.held' = Run.held + s.gives
  Run.failed' = Run.failed
  s = Validate implies one Run.configuration' else Run.configuration' = Run.configuration
}

-- First failure: a failed stage ends the run.
pred fail[s: Stage] {
  ready[s]
  Run.failed' = s
  Run.held' = Run.held
  Run.configuration' = Run.configuration
}

pred skip { Run.held' = Run.held and Run.failed' = Run.failed and Run.configuration' = Run.configuration }

fact init { Run.held = Settings and no Run.failed and no Run.configuration }
fact transitions { always (skip or some s: Stage | succeed[s] or fail[s]) }

-- START-001: after a failure nothing more is established.
assert nothingAfterFailure { always (some Run.failed implies always Run.held' = Run.held) }
check nothingAfterFailure for 3 but 1..5 steps

-- START-002: the configuration never changes once the container has started.
assert configurationFixed {
  always (StartedContainer in Run.held implies always Run.configuration' = Run.configuration)
}
check configurationFixed for 3 but 1..5 steps

run started { eventually StartedContainer in Run.held } for 3 but 1..5 steps
run telemetryFails { eventually Run.failed = StartTelemetry } for 3 but 1..5 steps
```

The planted bugs for this model are a reload step that changes the configuration of a started container, which
`configurationFixed` must catch, and a stage that runs after a failure, which `nothingAfterFailure` must catch.
