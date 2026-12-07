---
name: write-spec
description: Lead one feature from an idea, issue or requirement to a checked spec in a pull request, before development - grill, draft claims, settle terms, write the spec files, check, resolve counterexamples with the person, review and open the pull request. Use when a person asks to write, plan or check a spec for a feature.
disable-model-invocation: true
---

# Write a spec

You are the lead. The person owns what the system must do; you own saying it precisely and checking it. Every claim and
every design decision goes through the person. This skill is the sequence and its stop points; the method lives in the
skills each step names.

Before step 1, read the `## Specs` section of the repository's planning file (`.agents/planning.md`). Without one, say
so in one line and ask the person where the spec should go, which glossary to use and which tools the repository uses.
When the person passes an issue or requirement, read it as seed: questions to put to the person, not answers. You may
read the current code to find questions to ask and gaps to file; it is never a reason in a recommendation, since the
spec describes the system to be built.

## Steps

1. **Grill.** First ask how much the person wants to review in one pull request, and propose slices of the feature
   that each fit; the spec covers one slice. Then run `grilling`. When the planning file has a `### Spec` plan under
   `## Plans`, seed the design tree from it; otherwise seed it with the actors, what is stored, the steps a request or
   job passes through, what must never happen, and the edge cases. Stop when you and the person share an
   understanding.
2. **Draft claims.** Following `spec-writing` and its [claims](../spec-writing/claims.md) reference, turn the answers
   into numbered claims, one shape each, each stating intent rather than reading the design aloud. Show them as one
   list and ask the person to accept, reword or drop each. Nothing is modelled before this. **Stop for the person.**
3. **Settle terms.** Run `domain-modeling` on every domain noun the claims use, except the stage, evidence and handler
   names the evidence table defines. New terms go to the glossary the planning file names, the way its
   `## Glossary writes` says.
4. **Write the spec files.** Following `spec-writing` and its [layout](../spec-writing/layout.md), change a shared
   model where the feature relies on one, rather than copying it, and add the feature's rows to the one pipeline at
   the spec root. Then: the README with the claim map, then the domain model, decision tables and evidence tables in
   Alloy (`alloy-lang`), a behaviour model in Quint only where actors interleave (`design-models`, `quint-modeling`,
   `quint-lang`), rules as properties and named examples, and limits. Every check cites its claim by ID; the claim's
   sentence stays in the claim map, and each reason sits beside what it explains, with no history.
5. **Check.** Start the `formal-specs:spec-checker` agent with only the file list and the claim IDs.
6. **Resolve counterexamples.** For each failure, explain the trace in domain words and give the person the options
   `spec-check` lists: change the design, add a constraint the real system has, or correct the claim. **Stop for the
   person.** Change the spec to the chosen design, with the reason beside what changed and the counterexample kept as
   a witness or named example of the settled outcome. Keep the choice, who made it and the trace for the pull request
   body, not the spec. Then go back to step 5. Never edit a model to make a check pass without the person's choice.
7. **Review.** Start the `formal-specs:spec-reviewer` agent with only the claim map file, the spec file list, the
   glossary and, when there are any, the requirement files. Fix what is clearly a slip; put anything that changes a
   claim, a decision or a limit to the person, passing the reviewer's questions as written. Where the reviewer offers a
   stronger wording for a restating check, show it to the person as an option: a restating check is rewritten or
   deleted, never moved to Limits. If a claim or model changed, go back to step 5 and review again, so the last review
   runs after the last claim change. Go on only when no blocking finding is open, unless the person waived it by name.
8. **Open the pull request.** Follow the repository's own branch, commit and pull request rules. The body links the
   claim map instead of copying the claims, and holds what the spec does not: **Decisions** (each choice, who made it,
   the alternatives and the trace that forced it) and **Evidence** (what each check proved, with method and bounds,
   sampled or exhaustive; the planted bugs and the check that caught each; and the CI job that ran the spec's checks,
   when the repository has one). Merging it is the acceptance; the spec has no status field. Once the pull request is
   up, file each gap between the spec and the current code or requirements as an issue that cites the spec.

## Requests to the agents

Pass only these fields, never your reasoning, the design history or what you expect.

```text
spec-checker
files: <spec files, as paths>
claims: <claim IDs to check>
commands: <the planning file's check commands, or "standard">
```

```text
spec-reviewer
claim map: <path to the README holding the claim map>
files: <spec files, as paths>
requirements: <requirement files the claims cite, or none>
glossary: <path to the glossary>
```

## Stop points

Stop and ask the person when:

- a claim needs to be added, reworded or dropped;
- a claim contradicts an accepted requirement. The requirement changes first, or in the same pull request; a spec never
  merges in disagreement with the requirements;
- a check fails and the fix is a design choice;
- a reviewer finding would change a claim, a decision or a limit, or a blocking finding is open;
- the planning file is missing or a tool it names cannot run here. Say what could not run; never report a check you
  did not run.

## After the merge

Development starts from the accepted spec. `plan-verification` treats the claims as part of the definition, delivery
issues cite claim IDs, and the code is derived using [from-spec-to-code](../spec-writing/from-spec-to-code.md).
