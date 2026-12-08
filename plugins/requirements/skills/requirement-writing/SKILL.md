---
name: requirement-writing
description: Use when writing, changing, retiring or reviewing a durable requirement - a behavioural contract that says what a user, API client, operator or auditor can expect - or when deciding whether a statement belongs in a requirement, a spec or engineering guidance. The style guide for requirements.
---

# Writing a requirement

A requirement is a durable, normative contract that says what the system is expected to do for someone who depends on
it. It describes desired behaviour, independent of the code, the evidence or the deployment. An accepted requirement may
be entirely unimplemented and have no evidence yet; that is a gap, not a defect in the requirement.

**The repository wins.** Read the `## Requirements` section of the repository's planning file (`.agents/planning.md`,
the file the `grilling` skill reads) before writing anything. It says where requirements live, the ID format and area
tokens, the template, the allowed classifications, where evidence lives and any extra rules. Without that section, ask
the person where requirements go before writing a file.

## The boundary test

A statement belongs in a requirement when a user, API client, operator or auditor would notice it being violated.

| Statement | Belongs in |
| --- | --- |
| An unknown tenant's request is refused, and the operator can tell it apart from a configuration failure | Requirement |
| The cache read and the session check are one atomic step | Spec (a design claim; `spec-writing` in `formal-specs`) |
| Sessions are stored in Redis with a TTL | Engineering guidance or code |
| The session check runs in under 50 ms | Requirement, if a consumer relies on it; otherwise engineering guidance |

A design claim that someone outside the team comes to rely on is a missing requirement: raise it with the person.

## Authority

- **Merge is acceptance.** A requirement proposed in a pull request is a proposal; one merged to the default branch is
  accepted. Change an accepted requirement through a later pull request.
- **No status fields.** Never record proposed, accepted, implemented, verified or partial in a requirement. Git holds
  history; evidence holds verification.
- **People decide.** Human review and merge are authoritative. Agent findings are advisory.

## One contract per file

One coherent contract per file, named by its ID. A contract may include its success, unknown-input and failure
outcomes. Split only when obligations can be adopted, revised or retired independently. Several acceptance criteria,
evidence types, components or technical boundaries are not by themselves a reason to split. A distinct obligation gets
a new ID; a refinement of the same contract keeps its ID.

[ids-and-lifecycle.md](ids-and-lifecycle.md) covers IDs, dependencies and retiring a requirement.

## Sections

Every requirement has a title, Description, Rationale, Sources, Acceptance criteria, Observability and Verification Plan,
plus optional Open questions. [format.md](format.md) says what goes in each. A repository's template may add sections;
it never drops Observability or the Verification Plan.

- **Sources:** where the obligation comes from, attributed. [sources.md](sources.md) has the rules, including never
  naming a client or partner in a public file.
- **Observability and Verification Plan:** what operators must detect, and what external evidence would show the
  contract holds. [observability-and-verification.md](observability-and-verification.md) has the rules and the human
  waiver.

[example.md](example.md) has two complete requirements to copy from.

## Writing rules

- **Name the consumer and the conditions.** Who depends on the behaviour, under which conditions, and what success and
  failure look like. State conditions as carefully as outcomes.
- **Name a meaningful violation.** Each acceptance criterion is an externally meaningful outcome that a real failure
  would break. "Requests are handled correctly" names none.
- **No implementation.** No tables, endpoints, libraries, metric names or test steps. Preserve a design constraint only
  when a person explicitly approved it, and say so.
- **Code is not a source.** Current behaviour explains what exists; it never establishes what is required.
- **Rule patterns.** When the `formal-specs` plugin is installed, write and review the Description and each
  acceptance criterion with its `rule-writing` skill. Criteria stay outcome statements: apply its checks, not its
  "must" and "only" keywords.
- **Don't invent policy.** A failure policy, scope or condition the sources don't settle is a question for the person.
- **Stop asking when it is clear.** Once the contract is clear, recommend finishing and list non-blocking uncertainty
  under Open questions.

## Changing a requirement

Before editing an accepted requirement, explain the effect on its contract, its dependents, its observability, its
verification plan, the evidence that cites it and other areas. Update the verification plan with changed criteria or
observability in the same pull request. Group logically dependent changes; don't bundle unrelated ones.

## Evidence

Evidence owns its links to requirement IDs; requirements never list their tests or results. The `acceptance-evidence`
skill covers writing and judging evidence that cites a requirement.

## Review checklist

- [ ] Passes the boundary test; no design detail or implementation.
- [ ] One coherent contract; any split is independently adoptable.
- [ ] Consumer, conditions, and success and failure outcomes are stated; every criterion names a meaningful violation.
- [ ] No criterion embeds a threshold value or an unnamed condition; each is a named term.
- [ ] A criterion with several conditions lists them under "the following" with a threshold (any, all, exactly one).
- [ ] ID follows the planning file's format, is unique across active and retired requirements and is never reused.
- [ ] Dependencies are hard prerequisites only, with none missing, circular or retired.
- [ ] Every source is attributed, regulatory duties are told apart from product decisions, and nothing is invented.
- [ ] No client or partner is named anywhere in the file, its links or its filename.
- [ ] Observability is considered deliberately, without instrumentation detail.
- [ ] The Verification Plan names external evidence categories, claims and limits, or records a person's waiver.
- [ ] No status fields, evidence inventories or test steps.
