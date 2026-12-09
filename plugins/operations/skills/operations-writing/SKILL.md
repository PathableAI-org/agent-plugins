---
name: operations-writing
description: Use when writing, changing, retiring or reviewing an operations expectation - a durable contract with the people who run and change a system (diagnosis, health and alerting, deployment and rollback, environments, recovery drills) - or when deciding whether a statement belongs in one. The style guide for operations expectations; requirement-writing stays the guide for requirements.
---

# Writing an operations expectation

An operations expectation is a durable, normative contract with the people who run and change a system: operators,
on-call, and developers who set it up or ship a change to it. It says what they rely on to see, run and recover the
system. A requirement says what users, API clients and auditors rely on; a spec claim says what the design guarantees
to meet either. An accepted expectation may be unimplemented and have no evidence yet; that is a gap, not a defect in
the expectation.

An expectation is a requirement in everything but its consumer. It uses the requirement format and lifecycle, with its
own ID area and folder. Follow the `requirements:requirement-writing` skill for authority by merge, one contract per
file, IDs, discovery, dependencies, retiring, sources, confidentiality, verification plans and the human waiver. This
skill holds only what differs.

**The repository wins.** Read the `## Operations` section of the repository's planning file (`.agents/planning.md`)
before writing anything. It names the root folder, the ID format, the areas in use, the template, the retired folder
and any extra rules. Without that section, ask the person where expectations go before writing a file.

## Who notices

Sort a statement by who notices when it breaks, and where.

| Statement | Who notices a break | Belongs in |
| --- | --- | --- |
| An unknown tenant's request is refused | A user or API client | Requirement |
| Protected data is recoverable from backups | An auditor | Requirement |
| An operator tells an unknown tenant apart from a failed configuration load | An operator | Operations expectation |
| A release is undone without a code change | The team shipping a change | Operations expectation |
| The cache read and the session check are one atomic step | Nobody directly; it carries one of the above | Spec claim (`formal-specs:spec-writing`) |
| Exporters use OTLP over protobuf | Developers, in code | Engineering guidance or code |

A duty that answers to an auditor or a regulator, such as backups, retention or audit records, is a requirement even
when operators carry it out. An expectation may add how operators see that the duty is met, such as an alert when a
backup fails. A statement a user, API client or auditor would notice is a missing requirement: raise it with the
person and write it with `requirements:write-requirement`. CI quality gates such as lint, tests and review protect the
code, not a running system, and stay engineering guidance.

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
- **No numbers in criteria.** A limit such as a rollback time is a named term in the criterion, with its value under
  Limits.
- **Data rules stay narrow.** A data-protection rule in an expectation limits that operator tool only, such as "no
  diagnostic record of a denial carries an identity claim". A rule for every signal is a requirement.
- **Rule patterns.** When the `formal-specs` plugin is installed, write and review the Description and each criterion
  with its `rule-writing` skill, as `requirements:requirement-writing` says for requirements.

## Sections

[format.md](format.md) has the frontmatter and sections, as differences from a requirement. [example.md](example.md)
has two complete expectations to copy from.

## Verification

An expectation has a Verification Plan, written as `requirements:requirement-writing` says. The evidence categories
that fit expectations are telemetry checks in the repository's local verification mode, workflow and policy checks on
pipeline configuration, deployed-environment checks run by people or CI, and manual drills for rollback and restore.
Evidence cites an expectation's ID the way it cites a requirement's, as `requirements:acceptance-evidence` says.

## Review checklist

- [ ] An operator, on-call or a developer running the system notices a break; no user, API client or auditor does.
- [ ] One coherent contract, in one area the planning file allows.
- [ ] Every `serves` ID exists and is not retired; an empty `serves` list is a cross-cutting need.
- [ ] Every criterion names the outcomes the operator tells apart, or the state they rely on, and a violation.
- [ ] No criterion names a signal, span, attribute, log field, metric, dashboard or tool.
- [ ] No criterion embeds a number; each limit is a named term with its value under Limits.
- [ ] No regulatory or audit duty is stated as an expectation.
- [ ] ID, sources, verification plan and lifecycle meet the `requirements:requirement-writing` checklist.
- [ ] No status fields, evidence inventories or test steps.
