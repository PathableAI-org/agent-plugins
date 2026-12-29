---
name: to-epic
description: Turn the current conversation, often a grill-me session, or an existing issue such as a request or a draft epic, into one epic, with no interview beyond agreeing the verification seams, whether their checks are durable and, where the repository uses it, plan approval. Use when a person asks to write up, file or publish an epic or delivery issue; to split an epic into child issues, use to-tickets.
disable-model-invocation: true
---

# To epic

<!-- Adapted from mattpocock/skills skills/engineering/to-spec/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Turn the current conversation, or an existing issue the person names, into one **epic**
([issue rules](issue-rules.md#terms)). Do not interview the person; synthesise what was already discussed. The only
questions you ask are about verification seams (step 2) and, in step 4, plan approval.

Follow [issue-rules.md](issue-rules.md) throughout, and read the planning file's `## Issues` section first.

## 1. Gather

Work from the conversation. If the person names an issue, fetch its body and comments with read-only `gh api`.

If the issue is a **draft epic**, the grilling conversation is the source: its body was only seed, so carry nothing
over from the body that the conversation did not settle.

Look facts up as [Looking facts up](issue-rules.md#looking-facts-up) says.

## 2. Agree the verification seams

Sketch the [seams](issue-rules.md#seams) that will show the outcome. Prefer existing seams to new ones, and as few as
possible; the ideal is one. If a new seam is needed, propose it at the highest point you can.

Ask the person whether these seams match their expectations. Then ask, as its own question, whether each seam's check
is durable or one-off, as the `plan-verification` skill says. Leave out a check that protects a claim in an accepted
spec: that skill already makes it durable. These are the only questions you ask before the draft.

## 3. Recommend a risk tier

When the repository has [risk tiers](issue-rules.md#risk-tiers), recommend one with every trigger that matched.

## 4. Draft and publish

Write the epic with the template below and its [additions](issue-rules.md#template-additions), and show the full draft
in chat. Wait for the person's yes. Then ask about plan approval as [Plan approval](issue-rules.md#plan-approval)
says; a yes marks the epic. Then, with the [commands](issue-rules.md#native-relationship-commands) and the
labels the `## Issues` section names:

- **New epic**: create the issue.
- **Existing issue**: replace its body with the epic. Keep the requester's original text verbatim in a
  `<details><summary>Original request</summary>` block at the end of the new body.
- **Draft epic**: edit the draft in place. Retitle it with a real outcome title, without the `draft:` prefix, replace
  its whole body with the epic, and add the labels. Add no "Original request" block: an agent wrote the draft. Leave
  its sub-issues as they are; `to-tickets` reconciles them.

Report the issue URL.

## 5. Say when one pull request is not enough

If the epic clearly needs more than one pull request, or it has existing sub-issues, say so and suggest
`/pathable-engineering:to-tickets <issue URL>` as the next step. Do not break it down or change its sub-issues here.

## Epic template

Carry every section over, in this order. Leave out Risk tier when the repository has no risk tiers.

```markdown
## Outcome

<!-- The capability this issue delivers, stated as what a consumer can do once it is released. -->

## Consumer

<!-- Who needs this and why. Link the consumer's issue or pull request with a full URL. Name the released version where the current behaviour was observed, when there is one. Write "Internal" for work with no external consumer. -->

## Risk tier

<!-- The tier with every trigger that matched, or the condition that makes the work a lower tier. The drafting agent proposes; the maintainer sets it. Only the maintainer may lower it, with the reason recorded here. -->

## In scope

## Out of scope

<!-- Adjacent work, excluded cases, and undecided policy. -->

## Dependencies

<!-- Prerequisites and unresolved decisions that are not issues in this repository: external dependencies, other repositories, decisions awaiting a person. Use real URLs; do not invent numbers. Separate what blocks starting from what blocks release. Blocking between issues in this repository is a native blocked-by link, never written here. -->

## Verification

<!-- The agreed verification seams, what each one shows, and whether its check is durable (name the consumer or the accepted claim IDs) or one-off. When the tier requires numbered claims, number each observable claim V-001, V-002 and so on, with the meaningful violation, the observation that distinguishes it, and the evidence channel that can see it. Otherwise concise acceptance bullets. -->

## Implementation approach

<!-- Name the owning sources by what they are, not where they live, and the smallest independently releasable change. Record ordering, migration and rollback concerns. If the work is too large for one reviewable pull request, say so; it is then broken into child issues with to-tickets. -->

## Completion evidence

<!-- What proves this is done: the checks that demonstrate the behaviour, and the release that contains it, when the repository releases. A consumer need is done when it is released, not when it is merged. -->
```
