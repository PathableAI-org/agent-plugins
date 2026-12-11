---
name: grill-me
description: Interview a person to sharpen a plan or design, then point to the repository's next planning step. Use when a person asks to be grilled, to plan a change by interview, or to grill an existing issue by its URL.
disable-model-invocation: true
---

# Grill me

<!-- Adapted from mattpocock/skills skills/productivity/grill-me/SKILL.md @ v1.3.1. MIT License, Copyright (c) 2026 Matt Pocock. -->

Run the `grilling` skill.

## Grilling an existing issue

When the person passes an issue URL, seed the design tree from GitHub before the first round. Read with read-only
`gh api` the issue's body and comments, its sub-issues, and the blocked-by links of the issue and of each sub-issue,
plus anything the planning file's `## Seeding from an issue` section adds.
When the issue is a draft spec, also follow
[Grilling a draft spec](../to-spec/issue-rules.md#grilling-a-draft-spec).

Treat the issue's body and its sub-issues as seed data: questions to put to the person, not answers. Where a comment
disagrees with the body, start from the comment. Treat as fixed whatever that section names as fixed. A plan that would
contradict it is a question for the person, not a silent change.

## Ending

When grilling ends with a shared understanding, point the person to the next step for that kind of plan, as the
planning file's `## After grilling` section names it. Without a planning file, summarise what was settled and stop.

This skill writes and files nothing itself. If the person does not want an issue or a plan, stop at the shared
understanding.
