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

Sort a statement by who notices when it breaks, and where. A statement belongs in a requirement when a user, API
client or auditor would notice it being violated.

| Statement | Who notices a break | Belongs in |
| --- | --- | --- |
| An unknown tenant's request is refused | A user or API client | Requirement |
| Protected data is recoverable from backups | An auditor | Requirement |
| The session check runs in under 50 ms | A user or client, if one relies on it; otherwise developers | Requirement, or engineering guidance |
| An operator tells an unknown tenant apart from a failed configuration load | An operator | Operations expectation |
| The cache read and the session check are one atomic step | Nobody directly; it carries one of the above | Spec (a design claim; `spec-writing` in `formal-specs`) |
| Sessions are stored in Redis with a TTL | Developers, in code | Engineering guidance or code |

A design claim that someone outside the team comes to rely on is a missing requirement: raise it with the person. A
duty that answers to an auditor or a regulator stays a requirement even when operators carry it out. A need that only
operators, on-call or the team shipping a change would notice is an operations expectation, never a requirement
section: write it with `write-operations-expectation`.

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
evidence that cites it, the operations expectations that serve it and other areas. Update the verification plan with
changed criteria in the same pull request. Group logically dependent changes; don't bundle unrelated ones.

## Evidence

Evidence owns its links to requirement IDs; requirements never list their tests or results. The `acceptance-evidence`
skill covers writing and judging evidence that cites a requirement.

## Review checklist

- [ ] Passes the boundary test; no design detail, implementation or test seam.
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
