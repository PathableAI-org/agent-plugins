---
name: operations-writing
description: Use when writing, changing, retiring or reviewing an operations expectation - a durable contract with the people who run and change a system (diagnosis, health and alerting, deployment and rollback, environments, recovery drills). The style guide for operations expectations; for sorting a statement between a requirement, an operations expectation, a spec and engineering guidance, requirement-writing's boundary test wins.
---

# Writing an operations expectation

An operations expectation is a durable, normative contract with the people who run and change a system: operators,
on-call, and developers who set it up or ship a change to it. It says what they rely on to see, run and recover the
system. A requirement says what users, API clients and auditors rely on; a spec claim says what the design guarantees
to meet either. An accepted expectation may be unimplemented and have no evidence yet; that is a gap, not a defect in
the expectation.

An expectation is a requirement in everything but its consumer and its sources. It uses the requirement format and
lifecycle, with its own ID area and folder, and its own [Sources](format.md#sources) rule. Follow the
`formal-specs:requirement-writing` skill for authority by merge, one contract per file, IDs, discovery, dependencies,
retiring, confidentiality, verification plans and the human waiver. This skill holds only what differs.

**The repository wins.** Read the `## Operations` section of the repository's planning file (`.agents/planning.md`)
before writing anything. It names the root folder, the ID format, the areas in use, the template, the retired folder
and any extra rules. Without that section, ask the person where expectations go before writing a file.

## Who must be told

Sort each statement with [the boundary test](../requirement-writing/SKILL.md#the-boundary-test) in
`formal-specs:requirement-writing`, and apply it to each criterion by itself. A statement belongs here when only
operators, on-call or the team shipping a change would have to be told before it changed. These cases are specific to
expectations:

- A duty that answers to an auditor stays a requirement, as that test says. An expectation may add how operators see
  that the duty is met, such as an alert when a backup fails.
- A statement a user, API client or auditor would have to be told about is a missing requirement: raise it with the
  person and write it with `formal-specs:write-requirement`.
- CI quality gates such as lint, tests and review protect the code, not a running system, and stay engineering
  guidance.

## Areas

Every expectation belongs to one area. A repository uses the areas its planning file names; these are the defaults.

| Area | What it covers |
| --- | --- |
| Diagnosis | What an operator detects, tells apart, measures or traces |
| Health | What health checks report, and which conditions page someone |
| Deployment | How a change reaches production, what passes first, ordering such as migrations before code, and rollback |
| Environments | What development, CI and staging reproduce, and what a new developer sets up locally |
| Recovery | Which recovery paths are drilled, and how often |

## Serves

The `serves` list names the requirements an expectation supports. Each one exists and is not retired. Requirements
never link to expectations. An expectation with no `serves` list is a cross-cutting need, such as following one request
through every service; that is legitimate, and the empty list is how a reviewer spots one.

## Writing rules

- **Name the need, never the signal.** An expectation says what the operator needs to know, such as "an operator can
  tell a cache hit from a tenant-file read". Span names, attributes, log fields, metric names, dashboards and alert
  tools are engineering design; the repository's engineering guidance says which signal meets each expectation.
- **Criteria name the outcomes to tell apart.** A diagnosis criterion lists the outcomes under "an operator can tell
  which one of the following" and names each. A criterion with no outcome named, such as "requests are observable",
  names no violation.
- **No test seams.** An expectation never names a test seam, as `pathable-engineering:plan-verification`'s
  `test-seams.md` reference defines it and says. An operator relies on production signals; a seam is not one.
- **No numbers in criteria.** A limit such as a rollback time is a named term in the criterion, with its value under
  Limits.
- **Data rules stay narrow.** A data-protection rule in an expectation limits that operator tool only, such as "no
  diagnostic record of a denial carries an identity claim". A rule for every signal is a requirement.
- **Wording.** Write the Description and each criterion as
  [requirement-writing's Wording](../requirement-writing/SKILL.md#wording) says, with two differences:
  - a limit that a criterion needs is stated under Limits, not in the Description;
  - "an operator can tell", "an operator can return" and the like stay, because there the ability is the promise. The
    check against "can" (6) does not apply to them.

## Sections

[format.md](format.md) has the frontmatter and sections, as differences from a requirement. [example.md](example.md)
has two complete expectations to copy from.

## Verification

An expectation has a Verification Plan, written as `formal-specs:requirement-writing` says. The evidence categories
that fit expectations are telemetry checks in the repository's local verification mode, workflow and policy checks on
pipeline configuration, deployed-environment checks run by people or CI, and manual drills for rollback and restore.
Evidence cites an expectation's ID the way it cites a requirement's, as `formal-specs:acceptance-evidence` says. In a
repository that keeps a spec, automated tests cite the claims that serve the expectation instead, as
`formal-specs:claim-coverage` says.

## Review checklist

Work through the "Every contract" and "Wording" parts of the shared
[review checklist](../requirement-writing/review-checklist.md), then these, which hold only what differs for an
expectation:

- [ ] **Who must be told.** Only an operator, on-call or the team shipping a change would have to be told before it
      changed. A statement a user, API client or auditor would have to be told about, a regulatory or audit duty
      included, is a missing requirement. It is a question for the person, not a finding: name it and suggest the
      requirement that would state it.
- [ ] **Area.** The expectation is in one area the planning file allows.
- [ ] **Serves.** Every `serves` ID exists under the requirements root and is not retired. Name each expectation with no
      `serves` list as cross-cutting, which is not by itself a finding.
- [ ] **Outcomes.** Every criterion names the outcomes the operator tells apart, or the state they rely on, and a
      violation.
- [ ] **Signals.** No criterion names a signal, span, attribute, log field, metric, dashboard or tool. A criterion
      that does is a finding, not a question.
- [ ] **Limits.** No criterion embeds a number; each limit is a named term with its value under Limits.
- [ ] **Sources.** The section meets [Sources](format.md#sources), not the requirement rule.
- [ ] **Wording.** "An operator can tell" and the like pass, as [Writing rules](#writing-rules) says.
