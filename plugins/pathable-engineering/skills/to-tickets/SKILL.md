---
name: to-tickets
description: Break a spec issue, or the current conversation, into tracer-bullet child issues, each exactly one pull request, linked as sub-issues of the spec with native blocked-by links, after reconciling the spec's existing sub-issues. Use when a person asks to split a spec into issues or tickets, or after to-spec says one pull request is not enough.
disable-model-invocation: true
---

# To tickets

<!-- Adapted from mattpocock/skills skills/engineering/to-tickets/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Break a spec into **child issues** ([issue rules](../to-spec/issue-rules.md#terms)): tracer-bullet vertical slices,
each declaring the issues that **block** it. One child issue is one pull request. A spec's existing sub-issues are
reconciled before any new child is created.

Follow [issue-rules.md](../to-spec/issue-rules.md) throughout, and read the planning file's `## Issues` section first.
Also:

- Never edit or close the parent spec, except to mark it as [Plan approval](../to-spec/issue-rules.md#plan-approval)
  says.
- Never edit the body of another draft spec. To hand it work, leave a comment on it.

## 1. Gather context

Work from the conversation. If the person passes a spec issue, fetch its body and comments with read-only `gh api`,
and its existing sub-issues with the blocked-by links of each and the issues each blocks. When the conversation was a grilling session on a draft
spec, it already settled each sub-issue's fate; carry those decisions over.

## 2. Explore

Look facts up about the current state as [Looking facts up](../to-spec/issue-rules.md#looking-facts-up) says, with
narrow questions; do not hand the lookup the plan.

Look for prefactoring that makes the change easy, and put it first: "make the change easy, then make the easy change."

## 3. Reconcile existing sub-issues

Give every existing sub-issue of the spec exactly one fate:

- **Keep**: it stays a child of this spec, and its body is rewritten to the child issue template below.
- **Move**: it becomes a sub-issue of another spec or draft spec. When it moves to a draft spec, leave it a short hand-off comment
  saying what moved and why.
- **Close**: close it as not planned, with a comment linking the spec, and detach it from the spec so no delivery
  counts it as a child.
- **Split**: rewrite it as one of the new slices, and create the others as new children.

Then list the blocked-by links on the spec's sub-issues that no longer hold after the reconciliation; they are
removed. For a split issue, list each issue it blocks that needs the new slices too; those get blocked-by links to
them.

## 4. Draft vertical slices

Each slice cuts a narrow but complete path through every layer it touches (the `## Issues` section's layers, or the
layers the repository's guidance describes): vertical, not a horizontal slice of one layer.

- A completed slice is verifiable on its own through the spec's agreed seams.
- Each slice fits in one fresh context window and is exactly one pull request.
- Any prefactoring comes first.

Give each slice its **blocking edges**: the other slices that must complete before it can start. A slice with no
blockers can start immediately.

**Wide refactors are the exception to vertical slicing.** A wide refactor is one mechanical change (rename a widely
used name, retype a shared type) whose blast radius fans across the whole codebase, so a single edit breaks many call
sites at once and no vertical slice can land green. Sequence it as expand, migrate, contract. First expand: add the new
form beside the old so nothing breaks. Then migrate the call sites in batches sized by blast radius, each batch its own
issue blocked by the expand, keeping checks green batch to batch because the old form still exists. Finally contract:
remove the old form once no caller remains, in an issue blocked by every migrate batch.

If the spec fits one pull request, say so and create nothing: the spec is itself the issue `orchestrate` runs. Its
existing sub-issues are still moved or closed as step 3 decided.

## 5. Quiz the person

Show the whole reconciliation first: each existing sub-issue with its fate, each hand-off comment and each blocked-by
link to remove. Apply none of it until the person approves it together with the breakdown.

Present the breakdown as a numbered list, marking each kept or split issue with its number. For each issue show:

- **Title**: short descriptive name.
- **Blocked by**: which other issues, if any, must complete first.
- **What it delivers**: the end-to-end behaviour it makes work.
- each section the `## Issues` section adds to the child issue template, such as the part of the parent's contract
  impact it delivers;
- **Proposed risk tier**, when the repository has [risk tiers](../to-spec/issue-rules.md#risk-tiers).

Ask whether the granularity is right (too coarse or too fine), whether each issue depends only on issues that genuinely
gate it, whether any should be merged or split, and whether the tiers are right. Iterate until the person approves.

Then ask about plan approval as [Plan approval](../to-spec/issue-rules.md#plan-approval) says, judging the
recommendation from every child. A yes marks the parent spec, not the children; with no spec issue, it marks each child.

## 6. Publish

On approval, apply the reconciliation first, with the
[commands](../to-spec/issue-rules.md#native-relationship-commands):

1. **Keep** and **split**: replace the issue's body with the child template, and set its labels.
2. **Move**: move it under the other spec, update its `## Parent` link when it has one, then leave the hand-off comment when the new parent is a draft spec.
3. **Close**: comment with a link to the spec, close it as not planned, then detach it from the spec.
4. Remove each blocked-by link that no longer holds.

Then publish the new children in dependency order, blockers first:

1. Create each child with its labels.
2. Attach it as a sub-issue of the spec.
3. Add each approved blocked-by link that does not exist yet, on new children and on kept or split issues alike.

On a plan-approval yes, add the marker label to the spec and the `Plan approval:` line to the end of its body, or,
with no spec issue, to each child as it is created.

Report what the reconciliation changed, the issue URLs and the links. The frontier is every issue whose blockers are
all done.

## Child issue template

Out of scope, consumer and outcome are inherited from the parent; do not repeat them. Leave out Risk tier when the
repository has no risk tiers.

```markdown
## Parent

<!-- Link to the spec issue. -->

## What to build

<!-- The end-to-end behaviour this issue makes work, not a layer-by-layer list. No file paths or code snippets. -->

## Acceptance criteria

- [ ] <!-- Each criterion observable through the parent's agreed verification seams. -->

## Risk tier

<!-- The tier with every trigger that matched. The drafting agent proposes; the maintainer sets it and only the maintainer lowers it, with the reason recorded here. -->
```
