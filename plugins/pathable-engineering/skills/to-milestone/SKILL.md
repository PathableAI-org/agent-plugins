---
name: to-milestone
description: Turn a grilling conversation about a milestone into a settled milestone description and one draft spec issue per planned spec, linked by native blocked-by links. Creates the milestone, or re-plans an existing one given its URL. Use when a person asks to write up or file a milestone plan.
disable-model-invocation: true
---

# To milestone

Turn the current conversation, normally a grilling session that followed the planning file's `### Milestone` plan,
into a **milestone**: a settled description plus one **draft spec** per planned spec
([issue rules](../to-spec/issue-rules.md#terms)). Do not interview the person; synthesise what was already discussed.

Follow [issue-rules.md](../to-spec/issue-rules.md) throughout, and read the planning file's `## Issues` section first.
Also:

- Nothing is written to GitHub (milestone, issue, link, comment) until the person approves the proposed milestone
  title (for a new milestone), description and draft list, shown in full in chat.
- The milestone description assumes every milestone it depends on is finished. Order between milestones lives only in
  native blocked-by links between issues, never in the description.
- Drafts carry no label other than the plan-approval marker. The risk tier, when the repository has tiers, is only recommended in the body; `to-spec` sets
  the label later.
- Running this skill is the person's request to create, read and set the milestone.

The next step after this skill is `/pathable-engineering:spec-milestone <milestone URL>`.

## 1. Gather

Work from the conversation. With no milestone given, a new one will be created. Given an existing milestone URL, read
with read-only `gh api` its description, and every issue in it (open and closed) with its sub-issues, comments and
blocked-by links. Treat the old description and the existing issues as data, not decisions: the conversation wins.

## 2. Write the milestone description

Use the milestone description template below, with its
[additions](../to-spec/issue-rules.md#template-additions).

## 3. Plan the drafts

One draft per spec the conversation settled, each with the draft template below, in dependency order (blockers
first), with the blocked-by links between them.

For an existing milestone, assign each open top-level issue in the milestone that is neither a spec nor a draft spec and has no sub-issues
to the draft it fits; it will become a sub-issue of that draft. Closed issues stay where they are: they are history,
read only as data. An existing open draft spec that matches a planned draft is that draft: plan to update its title
and body in place with the draft template, keeping its sub-issues, instead of filing a second one. List for the person
to decide, and never close, move or remove unasked:

- an open issue that fits no draft;
- an open spec whose title does not start with `draft:`, with or without child issues: it stays a settled spec unless
  the person says otherwise;
- any other open issue that already has sub-issues, since `grill-me` and `to-tickets` reconcile only a draft's direct
  sub-issues.

## 4. Show the person

Show, in chat: the new milestone's title, the full milestone description, each draft's title and full body, each
blocked-by link, and, when re-planning, each existing draft updated in place, each existing blocked-by link between
drafts that the new plan drops, to be removed, each existing issue and the draft it moves under, and each issue listed
for the person. Iterate until the person approves. Apply nothing before that.

Then ask about plan approval as [Plan approval](../to-spec/issue-rules.md#plan-approval) says, judging the
recommendation from every draft. A yes marks every draft this run creates or updates.

## 5. Publish

On approval, with the [commands](../to-spec/issue-rules.md#native-relationship-commands):

1. New milestone:
   `gh api -X POST repos/<owner>/<repo>/milestones -f title=<title> -F description=@<file>`.
   Existing: `gh api -X PATCH repos/<owner>/<repo>/milestones/<number> -F description=@<file>`.
2. Create the drafts in dependency order, blockers first, each in the milestone, titled `draft: <topic>`, with no
   labels but the plan-approval marker on a yes, and the `Plan approval:` line at the end of each body on a yes.
   Update each existing draft planned in place instead.
3. Remove each blocked-by link between drafts that the new plan drops. Then add each planned link that does not exist
   yet.
4. Move each existing issue under its draft.
5. Report the milestone URL, each draft URL and the links, and point to
   `/pathable-engineering:spec-milestone <milestone URL>`.

## Milestone description template

```markdown
<!-- No file paths. Assumes the milestones it depends on are finished. -->

## Goal

<!-- One paragraph: what the milestone makes possible, and for whom. -->

## Outcomes

<!-- Numbered: what a consumer or contributor can do once the milestone is done. -->

## Guarantees

<!-- Numbered: testable statements every spec in the milestone must keep true. -->

## Completion boundary

<!-- What must be true for the milestone to be done, and what may follow later. -->

## Out of scope

<!-- What this milestone does not do. -->
```

## Draft template

Title: `draft: <topic>`. Leave out Recommended risk tier when the repository has no risk tiers. The body:

```markdown
> [!NOTE]
> Draft spec. This body only seeds a grilling session, and its sub-issues are prior data, not decisions. Run `/pathable-engineering:grill-me` on this issue's URL to take it to a spec.

## Purpose

<!-- The part of the milestone's outcomes this spec delivers. -->

## Already settled

<!-- What the milestone grilling decided for this spec, and which milestone guarantees it must keep. -->

## Questions for the grilling session

<!-- Numbered open questions. The last is always: "What evidence will show this spec is delivered: which verification seams, and what does each show?" -->

## Recommended risk tier

<!-- The tier with every trigger that matched. The maintainer sets it at to-spec. -->

## Depends on

<!-- The drafts or specs this one builds on and what it takes from each. The order itself is the native blocked-by links. -->
```
