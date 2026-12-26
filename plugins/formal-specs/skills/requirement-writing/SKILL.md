---
name: requirement-writing
description: Use when writing, changing, retiring or reviewing a durable requirement - a behavioural contract that says what a user, API client or auditor can expect - or when deciding whether a statement belongs in a requirement, an operations expectation, a spec or engineering guidance. The style guide for requirements; operations expectations have their own guide, operations-writing.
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

This is the one copy of the test that sorts a statement between a requirement, an operations expectation, a spec and
engineering guidance. Ask: **who would have to be told before this changed?**

| Who must be told | It is |
| --- | --- |
| A user, API client or auditor | A requirement |
| An operator, on-call or the team shipping a change | An operations expectation |
| Nobody in the rows above | A design claim in a spec (`spec-writing`), or engineering guidance |

A user or API client observes almost every detail, such as a status code, a field order or a timing. Observing a detail
is not the test. A detail is a promise when changing it would break someone in the table's first two rows who is
entitled to rely on it, so they would have to be told first. "The team shipping a change" is in the second row for what
it relies on in the running system, such as a deploy, a rollback or an environment; a detail only the code relies on,
such as a storage choice or a CI gate, is in the third row.

- **Each statement passes by itself.** The test applies to each acceptance criterion and each spec claim, not only to a
  file as a whole. A criterion that nobody in the first two rows would have to be told about is a design claim. A
  criterion that states how an outcome is reached, where the outcome alone would do, states a mechanism, which is a
  design claim.
- **A visible design claim is decided, not assumed.** A design claim that someone in the first two rows would have to be
  told about is a missing requirement or operations expectation, until the person decides to promise it or to keep it
  free to change (`spec-writing`'s [claims](../spec-writing/claims.md#design-claims) says how a spec records each).
- **References run one way.** A spec cites the requirements and expectations it serves. A requirement or expectation
  never cites a spec file, a claim ID or the spec work that led to it.

A duty that answers to an auditor or a regulator stays a requirement even when operators carry it out. A need that only
operators, on-call or the team shipping a change would have to be told about is an operations expectation, never a
requirement section: write it with `write-operations-expectation`.

Examples:

| Statement | Who must be told | It is |
| --- | --- | --- |
| An unknown tenant's request is refused | Users and API clients | Requirement |
| Protected data is recoverable from backups | An auditor | Requirement |
| The session check runs in under 50 ms | Clients, if they were promised it; otherwise nobody | Requirement, or engineering guidance |
| An operator tells an unknown tenant apart from a failed configuration load | Operators | Operations expectation |
| The cache read and the session check are one atomic step | Nobody; it carries one of the above | Design claim in a spec |
| Sessions are stored in Redis with a TTL | Nobody | Engineering guidance or code |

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

Every requirement has a title, Description, Rationale, Acceptance criteria and Verification Plan, plus optional
Sources and Open questions. [format.md](format.md) says what goes in each. A repository's template may add sections; it
never drops the Verification Plan, and it holds no section for operator needs.

- **The whole contract:** the Description and the acceptance criteria state every obligation and every exception. No
  obligation, or exception to one, appears only in Sources or only in a shared context document.
- **Rationale:** why the obligation exists and what a failure means to its consumer. When the obligation involves a
  regulation, the Rationale says whether it is a direct regulatory duty, a product decision informed by the regulation
  or a client practice.
- **Sources:** optional, and links only. [sources.md](sources.md) has the rules, including which requirements link
  their regulation and never naming a client or partner in a public file.
- **Verification Plan:** what external evidence would show the contract holds.
  [verification-plans.md](verification-plans.md) has the rules and the human waiver.

[example.md](example.md) has two complete requirements to copy from.

## Writing rules

- **Name the consumer and the conditions.** Who depends on the behaviour, under which conditions, and what success and
  failure look like. State conditions as carefully as outcomes.
- **Name a meaningful violation.** Each acceptance criterion is an externally meaningful outcome that a real failure
  would break. "Requests are handled correctly" names none.
- **No test seams.** A requirement never names a test seam, as `pathable-engineering:plan-verification`'s
  `test-seams.md` reference defines it and says. A criterion names the outcome; a seam is only how a test reaches it for
  now.
- **No implementation.** No tables, endpoints, libraries, metric names or test steps. Preserve a design constraint only
  when a person explicitly approved it, and say so.
- **Code is not a source.** Current behaviour explains what exists; it never establishes what is required.
- **Rule patterns.** Write and review the Description and each acceptance criterion with the `rule-writing`
  skill. Criteria stay outcome statements: apply its checks, not its
  "must" and "only" keywords.
- **Don't invent policy.** A failure policy, scope or condition the sources don't settle is a question for the person.
- **Stop asking when it is clear.** Once the contract is clear, recommend finishing and list non-blocking uncertainty
  under Open questions.

## Changing a requirement

Before editing an accepted requirement, explain the effect on its contract, its dependents, its verification plan, the
evidence that cites it, the claims that serve it with their tests, the operations expectations that serve it and other areas. Update the verification plan with
changed criteria in the same pull request. Group logically dependent changes; don't bundle unrelated ones.

## Evidence

Evidence owns its links to requirement IDs; requirements never list their tests or results. The `acceptance-evidence`
skill covers writing and judging evidence that cites a requirement. In a repository that keeps a spec, automated tests
cite the claims that serve the requirement instead, as `claim-coverage` says.

## Review checklist

- [ ] Each new or changed criterion passes [the boundary test](#the-boundary-test) by itself: the review names who
      would have to be told before it changed, and finds no criterion that states a mechanism.
- [ ] No design detail, implementation or test seam.
- [ ] No spec file, claim ID or spec work is cited.
- [ ] One coherent contract; any split is independently adoptable.
- [ ] Consumer, conditions, and success and failure outcomes are stated; every criterion names a meaningful violation.
- [ ] No criterion embeds a threshold value or an unnamed condition; each is a named term.
- [ ] A criterion with several conditions lists them under "the following" with a threshold (any, all, exactly one).
- [ ] ID follows the planning file's format, is unique across active and retired requirements and is never reused.
- [ ] Dependencies are hard prerequisites only, with none missing, circular or retired.
- [ ] Every obligation and exception is in the Description or the acceptance criteria, never only in Sources or a
      shared context document.
- [ ] Sources meets [sources.md](sources.md): links only, no decision history, a regulatory duty links its regulation,
      nothing invented.
- [ ] The Rationale says why the obligation exists and, when a regulation is involved, whether it is a direct duty, a
      product decision informed by the regulation or a client practice.
- [ ] No client or partner is named anywhere in the file, its links or its filename.
- [ ] No operator need is stated in the requirement; each is an operations expectation.
- [ ] The Verification Plan names external evidence categories, claims and limits, or records a person's waiver.
- [ ] No status fields, evidence inventories or test steps.
