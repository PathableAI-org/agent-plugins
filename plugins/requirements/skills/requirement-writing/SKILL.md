---
name: requirement-writing
description: Use when writing, changing, retiring or reviewing a durable requirement - a behavioural contract that says what someone who depends on the system can expect, such as a user, a caller, an auditor or an operator - or when deciding whether a statement belongs in a requirement, a spec or engineering guidance. The style guide for requirements of every classification; a classification may name a further guide, such as operations-writing.
---

# Writing a requirement

A requirement is a durable, normative contract that says what the system is expected to do for someone who depends on
it. It describes desired behaviour, independent of the code, the evidence or the deployment. An accepted requirement may
be entirely unimplemented and have no evidence yet; that is a gap, not a defect in the requirement.

**The repository wins.** Read the `## Requirements` section of the repository's planning file (`.agents/planning.md`,
the file the `grilling` skill reads) before writing anything. It says where requirements live, the ID format and area
tokens, the template, where evidence lives and any extra rules. Without that section, ask the person where requirements
go before writing a file. The section also makes three choices that are off by default: classifications, the
Verification Plan and a retired folder. [classifications.md](classifications.md) says how it makes each. When it lists
classifications, read that file and the writing guide of each classification your requirement has.

## The boundary test

This is the one copy of the test that sorts a statement between a requirement, a spec and engineering guidance. Ask:
**would someone who relies on this have to be told before it changed?**

| Who must be told | It is |
| --- | --- |
| Someone who relies on it, whoever they are: a user, an API client, a caller of a package, an auditor, an operator, on-call, the team shipping a change | A requirement |
| Nobody | A design claim in a spec (`formal-specs:spec-writing`), or engineering guidance |

A user or API client observes almost every detail, such as a status code, a field order or a timing. Observing a detail
is not the test. A detail is a promise when changing it would break someone who is entitled to rely on it, so they would
have to be told first. The team shipping a change relies on the running system, such as a deploy, a rollback or an
environment. A detail only the code relies on, such as a storage choice or a CI gate, is in the second row.

- **Each statement passes by itself.** The test applies to each acceptance criterion and each spec claim, not only to a
  file as a whole. A criterion that nobody would have to be told about is a design claim. A criterion that states how an
  outcome is reached, where the outcome alone would do, states a mechanism, which is a design claim.
- **A visible design claim is decided, not assumed.** A design claim that someone would have to be told about is a
  missing requirement, until the person decides to promise it or to keep it free to change ("Design claims" in the
  `claims.md` reference of `formal-specs:spec-writing` says how a spec records each).
- **References run one way.** A spec cites the requirements it serves. A requirement never cites a spec file, a claim ID
  or the spec work that led to it.

Whoever relies on a statement, it is a requirement like any other. Whether it is in the [right
classification](classifications.md#which-classification) is a second question, asked only when the planning file says
who relies on each classification. For that question, a duty that answers to an auditor or a regulator is relied on by
them, even when operators carry it out.

Examples:

| Statement | Who must be told | It is |
| --- | --- | --- |
| An unknown tenant's request is refused | Users and API clients | Requirement |
| Protected data is recoverable from backups | An auditor | Requirement |
| The session check runs in under 50 ms | Clients, if they were promised it; otherwise nobody | Requirement, or engineering guidance |
| An operator tells an unknown tenant apart from a failed configuration load | Operators | Requirement |
| The cache read and the session check are one atomic step | Nobody; it carries one of the above | Design claim in a spec |
| Sessions are stored in Redis with a TTL | Nobody | Engineering guidance or code |

## Authority

- **Merge is acceptance.** A requirement proposed in a pull request is a proposal; one merged to the default branch is
  accepted. Change an accepted requirement through a later pull request.
- **No status fields.** Never record proposed, accepted, implemented, verified or partial in a requirement. Git holds
  history; evidence holds verification.
- **People decide.** Human review and merge are authoritative. Agent findings are advisory.

## One contract per file

One coherent contract per file, named by its ID. A contract may include its success, unknown-input and failure outcomes.
Split only when obligations can be adopted, revised or retired independently. Several acceptance criteria, evidence
types, components or technical boundaries are not by themselves a reason to split. A distinct obligation gets a new ID;
the same promise to the same people keeps its ID when its meaning changes.

[ids-and-lifecycle.md](ids-and-lifecycle.md) covers IDs, dependencies and retiring a requirement.

## Sections

Every requirement has a title, Description, Rationale and Acceptance criteria, plus optional Definitions, Sources and
Open questions. It has a Verification Plan too when the planning file turns that on. [format.md](format.md) says what
goes in each. A repository's template, or a classification, may add sections.

Each fact has one home, with or without a spec:

- **Acceptance criteria:** every obligation, condition and exception. No other section states one, and neither does a
  shared context document.
- **Description:** who relies on the contract and what they get, in one short paragraph and in terms as general as the
  title's. It promises nothing of its own: without it, the contract is the same. A sentence that says what happens in
  some case, or that gives a condition, an exception, a refusal or a restriction, belongs in a criterion instead, and a
  definition or a limit where the next item says.
- **Definitions:** a named term or limit that only this requirement uses ([Naming](#naming) says what gets a name). A
  criterion uses the term and does not repeat its definition. A term that another requirement or a spec uses too goes in
  the repository's glossary. A limit goes in the section that a classification adds for limits, when there is one. A
  definition says what a term covers or what value a limit has. What must happen then is an obligation.
- **Criteria as claims:** where the repository keeps no spec ([What a claim
  is](../claim-coverage/SKILL.md#what-a-claim-is) in `claim-coverage` tells), tests protect the acceptance criteria
  themselves, and each one has a written-out [ID](ids-and-lifecycle.md#criterion-ids).
- **Rationale:** why the obligation exists and what a failure means to its consumer. When the obligation involves a
  regulation, the Rationale says whether it is a direct regulatory duty, a product decision informed by the regulation
  or a client practice.
- **Sources:** optional, and links only. [sources.md](sources.md) has the rules, including which requirements link
  their regulation and never naming a client or partner in a public file.
- **Verification Plan,** when it is on: what external evidence would show the contract holds.
  [verification-plans.md](verification-plans.md) has the rules and the human waiver.

[example.md](example.md) has four complete requirements to copy from.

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
- **Wording.** The kind of each sentence decides its wording, as [Wording](#wording) says.
- **Don't invent policy.** A failure policy, scope or condition the sources don't settle is a question for the person.
- **Stop asking when it is clear.** Once the contract is clear, recommend finishing and list non-blocking uncertainty
  under Open questions.

## Wording

Write each definition and each acceptance criterion with the `rule-writing` skill, which
[tells a rule from an outcome statement](../rule-writing/SKILL.md#when-the-forms-apply):

- **Description.** Plain sentences that state neither ([Sections](#sections)).
- **Definitions.** Each one is a rule and uses one of the sentence forms.
- **Acceptance criteria.** Every criterion is an outcome statement, whatever its shape. A criterion that needs a
  definition or a named limit uses its term.
- **Checks.** A rule takes every check, and an outcome statement takes
  [the checks that skill lists for it](../rule-writing/SKILL.md#checks-for-an-outcome-statement). Neither takes the
  checks for embedded thresholds (21) and conditions (23): [Naming](#naming) decides those.
- **An ability that is the promise.** "An operator can tell", "an operator can return" and any other ability promised to
  an operator keep their "can", because there the ability is the promise. The check against "can" (6) fits every other
  "can".
- **Exceptions.** When the outcome differs in the case an exception names, a criterion covers that case.

## Naming

A requirement may state a number or a condition without naming it. Only these give one a name:

- several sentences use it, in this requirement or in others;
- the sentence is clearer with the name than without it.

Otherwise the value or the condition stays in its sentence. One idea has one name, and a word keeps the meaning that its
definition gives it. A person approves each new, renamed or removed glossary term, and each changed definition.

## Changing a requirement

Before editing an accepted requirement, explain the effect on its contract, its dependents, the evidence that cites it,
the claims that serve it with their tests, the tests that cite its criteria, the requirements that list it under a field
such as `serves`, its Verification Plan when it has one, and other areas. Update that plan with changed criteria in the
same pull request. Group logically dependent changes; don't bundle unrelated ones.

When the Description of an accepted requirement states rules, follow [Rules in an accepted
Description](ids-and-lifecycle.md#rules-in-an-accepted-description).

## Evidence

Evidence owns its links to requirement IDs; requirements never list their tests or results. The `acceptance-evidence`
skill covers writing and judging evidence that cites a requirement. Automated tests cite claims instead, as
`claim-coverage` says: the spec claims that serve the requirement or, without a spec, its acceptance criteria.

## Review checklist

[review-checklist.md](review-checklist.md) holds every check a requirement must pass. Work through it before you send a
requirement to review, and when you review one. [who-reports.md](who-reports.md) says which review reports each kind of
finding.
