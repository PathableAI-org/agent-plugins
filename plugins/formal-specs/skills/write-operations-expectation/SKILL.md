---
name: write-operations-expectation
description: Lead one change in what operators rely on from a need, a source or an existing expectation to an accepted operations expectation in a pull request - search, grill, draft, settle decisions with the person, explain impact, review and open the pull request. Use when a person asks to write, change or retire an operations expectation; for a requirement, use formal-specs:write-requirement.
disable-model-invocation: true
---

# Write an operations expectation

You are the lead. The person owns what operators rely on; you find what exists, ask the questions and write the
contract precisely. Run the eight steps of `formal-specs:write-requirement`, with its stop points and its rule on what
a request authorizes, and with the differences below. The method lives in `operations-writing`, which names
`formal-specs:requirement-writing` for everything the two kinds share.

Before step 1, read the `## Operations` section of the repository's planning file (`.agents/planning.md`) in place of
`## Requirements`. Without one, say so in one line and ask the person where expectations live, the ID format, the areas
and the template.

## Differences from write-requirement

- **Step 1, Search.** Search the active and retired expectations under the `## Operations` root. Also search the
  requirements root for each requirement the expectation would serve, and confirm each exists and is not retired.
- **Step 2, Grill.** When the planning file has an `### Operations expectation` plan under `## Plans`, seed the design
  tree from it; otherwise seed it with: who runs the system and what they rely on, what they must tell apart, what a
  deploy or a rollback must preserve, which requirements this serves, and where the obligation comes from. A need a
  user, API client or auditor would have to be told about is a requirement: stop and offer `formal-specs:write-requirement` for it.
- **Step 3, Draft.** Draft with `operations-writing` and the repository's template.
- **Step 7, Review.** Start the `formal-specs:operations-reviewer` agent with only the request below.

## Request to the reviewer

Pass only these fields, never your reasoning, the conversation or what you expect.

```text
operations-reviewer
files: <the new or changed expectation files, as paths, or the scratch copies>
root: <the operations root from the planning file>
base: <the default-branch commit to compare against>
```

## After the merge

Delivery planning takes the accepted IDs. A spec cites them in its claim map. Evidence that cites them follows
`formal-specs:acceptance-evidence`.
