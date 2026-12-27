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
Read the `## Requirements` and `## Operations` sections too, when the planning file has them, for where the
requirements and operations expectations the claims serve live. When the person passes an issue, requirement or
operations expectation, read it as seed: questions to put to the person, not answers. You may read the current code
to find questions to ask and gaps to file; it is never a reason in a recommendation, since the spec describes the
system to be built.

## Steps

1. **Grill.** First ask how much the person wants to review in one pull request, as a number of new claims, a number
   of replacing claims and a number of models, and record that size budget. A replacing claim takes a new ID for a
   claim it retires ([retiring a claim](../spec-writing/claims.md#retiring-a-claim)); a new claim replaces none. Propose
   slices of the feature that each fit it; the spec covers one slice.
   Then run `grilling` for the kind `spec`; it seeds the tree and parks each decision a spec never decides. Stop when
   you and the person share an understanding. Draft no claim from a parked decision. Then, before drafting claims,
   search the spec root for every concept the feature needs. A concept that a sibling feature's file declares is a stop
   point: propose the refactor pull request that moves it to a shared model first, as
   [layout](../spec-writing/layout.md#moving-a-model-to-the-shared-level) says, and stop for the person.
   Then count the kinds of run the spec has with this slice. With more than one, each is a
   [phase](../spec-writing/layout.md#phases), and a kind the slice brings starts as one. Two pull requests may come
   before this feature's, in this order, and each is a stop point: one that splits each shared model that
   [belongs to two phases](../spec-writing/layout.md#splitting-a-model-that-belongs-to-two-phases), and one that moves
   each kind of run the spec already has into its phase folder, when it has none.
2. **Draft claims.** Following `spec-writing` and its [claims](../spec-writing/claims.md) reference, turn the answers
   into numbered claims, one shape each, each stating intent rather than reading the design aloud. Show them as one
   list and ask the person to accept, reword or drop each. Before you show the list, read each requirement and operations
   expectation the claims serve, sentence by sentence, and name beside the list each promise in this slice that no claim
   or visible outcome makes: the person adds a claim or row or has Limits list it. When someone outside sees a claim's
   outcome, show its [visible-outcomes](../spec-writing/visible-outcomes.md) rows too, and ask about each design row.
   Nothing is modelled before this. **Stop for the person.** Whenever a later step rewords or drops a claim, name to the
   person again each promise that no claim or visible outcome now makes. Then compare the accepted claims with the size
   budget. When the budget names no model and an accepted claim has a shape a tool could check, ask the person whether
   that claim stays unchecked this slice. A claim has such a shape when its part in `spec-writing`'s parts table is
   checked by Alloy or Quint: a domain model, a branching pipeline, a decision table or a behaviour model. **Stop for
   the person.** Limits lists each claim they leave unchecked as checked by review only.
3. **Settle terms.** Run `domain-modeling` on every domain noun the claims use, except the stage, evidence and handler
   names the evidence table defines. New terms go to the glossary the planning file names, the way its
   `## Glossary writes` says.
4. **Write the spec files.** Following `spec-writing` and its [layout](../spec-writing/layout.md), change a shared
   model where the feature relies on one, rather than copying it, and add the feature's rows to the pipeline for each
   kind of run it takes part in ([pipelines](../spec-writing/layout.md#pipelines)). Where the feature consumes a
   mechanism, write its contribution in its own file, one file for each phase it touches, and read each produced value
   through the producer, as `spec-writing`'s producers reference says. Add the feature's files to the `open` lines of
   the [composition file](../spec-writing/layout.md#composition-files) of each kind of run it takes part in, and put a
   claim that names another feature's outcomes, or the whole contributed set, there. Where it contributes to either
   side of a [boundary](../spec-writing/layout.md#boundaries), add its files and its part of the mapping there too;
   when a hand-over has no boundary yet, add it as [layout](../spec-writing/layout.md#boundaries) says.
   Then: the README with the claim map and visible outcomes, then the domain model, decision tables and evidence tables
   in Alloy (`alloy-lang`), a behaviour model in Quint only where actors interleave (`design-models`, `quint-modeling`,
   `quint-lang`), rules as properties and named examples, and limits. Every check cites its claim by ID; the claim's
   sentence stays in the claim map, and each reason sits beside what it explains, with no history. Then search the spec
   text, glossary terms included, for each decision grilling parked, and check that no claim, visible outcome,
   definition, rule, reason or limit answers it. Take out an answer a rule, reason or limit gives when the spec does not
   need it. When the answer is in a claim, visible outcome or glossary definition, or the spec needs it, **stop for the
   person** and put the parked decision to them.
5. **Check.** Start the `formal-specs:spec-checker` agent with only its fields under [Requests to the
   agents](#requests-to-the-agents). The files are not committed yet, so its `files` are every file the slice changes
   and every file that opens one of them, directly or through another file, composition files and boundaries included.
   For each accepted claim its report lists under `Worth` as held by nothing and Limits does not list, write the part
   that holds it and run this step again. A claim that has to stay unchecked is a limit: ask the person.
   After the first check, show the person each runnable model's constants, the reason its header gives and the planted
   bugs that need them. The constants the person accepts are limits of the spec.
6. **Resolve counterexamples.** For each failure, explain the trace in domain words and give the person the options
   `spec-check` lists: change the design, add a constraint the real system has, correct the claim, or treat it as a
   product decision. **Stop for the person.** A claim held by a product decision goes in the pull request body as an
   open question. Change the spec to the chosen design, with the reason beside what changed and the counterexample kept as
   a witness or named example of the settled outcome. Keep the choice, who made it and the trace for the pull request
   body, not the spec. Then go back to step 5. Never edit a model to make a check pass without the person's choice.
7. **Review, at most two rounds.** Before each round, commit the spec files on a branch, as the repository's branch and
   commit rules say, so a later round has a base. Round 1 starts three agents at the same time, each with the first-round
   fields, and they review the whole slice: `formal-specs:spec-reviewer` (the spec's own quality),
   `formal-specs:coverage-reviewer` (whether the claims promise what their requirements and expectations promise) and
   `formal-specs:translation-reviewer` (whether each check says what its claim says). Run the last two as
   [running-reviewers](../assess-spec/running-reviewers.md) says. Once all three have replied, answer every finding:
   - **A slip:** fix it. A check corrected to say what its sentence says is one.
   - **A change to a claim, a decision or a limit:** put it to the person. For a `gap`, that is a new or wider claim or
     row, or a line in Limits with the reason. For a `needless` or `duplicate` finding, offer its simpler version. Offer
     the stronger wording for a check that restates the model too
     ([Meaningful checks](../spec-writing/SKILL.md#meaningful-checks)).
   - **A question marked `for the person`** under `escalation`: pass it on as written. A requirement problem is a
     [stop point](#stop-points) as soon as it arrives.
   - **A finding marked `already there`,** outside this slice: leave it, and name it under Open questions in the pull request body.

   If a claim, visible outcome, glossary term or model changed, go back to step 5, then run round 2: the same three
   agents with `previous`, each its own findings, and `since` added, so each closes its round 1 findings and reviews
   only what changed. Answer round 2's findings the same way, and run step 5 again if one of those changed, but start no
   third round, apart from the restart that `requirement-problem.md` asks for after a requirement problem. Every finding
   still open after the last round that ran goes to the pull request body as an open question for the person who reviews
   it. Compare the spec with the size budget after each round.
8. **Open the pull request.** First, when the planning file's `## Tests` section says how a pending claim is marked, mark
   each new claim whose code is not built, in this change, as [claim-coverage](../claim-coverage/SKILL.md#covered) says.
   Follow the repository's own branch, commit and pull request rules. The body links the
   claim map instead of copying the claims, and holds what the spec does not: **Decisions** (each choice, who made it,
   the alternatives and the trace that forced it, the wording you settled yourself, and the record of each
   [retired claim](../spec-writing/claims.md#retiring-a-claim)), **Evidence** (what each check
   proved, with method and bounds, sampled or exhaustive; the planted bugs, the requirement or expectation sentence each
   came from and the check that caught each; and the CI job that ran the spec's checks, when the repository has one) and
   **Open questions** (each review finding still open after the last review round, as the reviewer wrote it, or none).
   Merging it is the acceptance; the spec has no status field. Once the pull request is up, file each gap between the
   spec and the current code or requirements as an issue that cites the spec.

## Questions to the person

Put to the person only a change to what the system must do or to what is left unchecked: a claim added, dropped or
given a different meaning, a design choice, a limit or an accepted constant. Settle wording that keeps a claim's
meaning yourself, such as a glossary word in place of a synonym or a sentence split by shape, and list what you settled
with your next question and in the pull request body. After about ten questions in one run, propose a smaller slice to
the person instead of asking more.

## Requests to the agents

Pass only these fields, never your reasoning, the design history or what you expect.
[reviewer-request](../reviewer-request/SKILL.md#request) defines them. In both requests, `base` is the default-branch
commit to compare against, `task` is the issue the person passed, or `none`, and
`locations` holds the roots, glossary and check commands the person gave when the planning file does not say, or `none`.

```text
spec-checker
base: <as above>
head: none
round: <n>
previous: <the findings and questions of the checker's last report, each with the answer; or none>
since: none
task: <as above>
files: <spec files, as paths>
locations: <as above>
planted: <for a constant change only: the planted bugs from the checker's earlier report, or none>
```

`since` stays `none`, so each check covers the whole slice.

```text
spec-reviewer, coverage-reviewer, translation-reviewer
base: <as above>
head: <the commit step 7 made for this round>
round: <1 or 2; or the next number for a restart after a requirement problem>
previous: <round 2 and a restart: that agent's own last findings and questions, each with the answer; else none>
since: <round 2 only: the commit round 1 reviewed; else none, a restart included>
task: <as above>
locations: <as above>
```

## Stop points

Stop and ask the person when:

- a claim needs to be added, dropped or given a different meaning;
- a claim contradicts an accepted requirement or operations expectation. It changes first, or in the same pull
  request; a spec never merges in disagreement with either;
- a requirement or operations expectation has a requirement problem, whether you or an agent found it at any step.
  `pathable-engineering:role-common` says what one is and gives the report, and the `requirement-problem.md` reference
  of `pathable-engineering:orchestrate` says what stops, what may continue and the three answers to offer. Here the
  dependent work is each claim that waits on it, with the models, tables and rules that hold it, work already
  under way is a check or review already running and the files already begun, and new work is any further claim, file or
  step. A claim left out goes to the pull request body as an open question;
- a design claim or visible-outcomes row, or anything Limits or a rule calls a design choice, is one someone in the
  boundary test's first two rows would have to be told about before it changed. Offer the two answers in [design
  claims](../spec-writing/claims.md#design-claims): promise it, or keep it free to change;
- a decision grilling parked is answered in a claim, visible outcome or glossary definition, or the spec needs an answer
  to it;
- a check fails and the fix is a design choice or a product decision;
- a reviewer finding would change a claim's meaning, a decision or a limit;
- the size budget names no model and an accepted claim has a shape a tool could check. Ask whether it stays
  unchecked; Limits lists each claim that does;
- the spec goes over the size budget. Offer two options: move something to a follow-up issue, or split the pull
  request. A decision the run raises that is not about the slice, such as retiring a requirement, goes to its own pull
  request;
- a constant or scope of a model whose constants the person accepted needs to change. Pass the checker the planted bugs
  from its earlier report as `planted`, and show the person its results at the new value. That every planted bug is
  still caught is not by itself a reason, since a smaller value can miss a bug nobody planted; the person decides;
- a concept the feature needs is declared in a sibling feature's file. Propose the refactor pull request that moves it
  to a shared model, before this feature's spec;
- a shared model turns out to belong to two phases, or the spec has more than one kind of run with this slice and no
  phase folders. Propose the split, then the move into phase folders, each in its own pull request, before this
  feature's spec;
- the planning file is missing or a tool it names cannot run here. Say what could not run; never report a check you
  did not run.

## After the merge

Development starts from the accepted spec. `plan-verification` treats the claims as part of the definition, delivery
issues cite claim IDs, the code is derived using [from-spec-to-code](../spec-writing/SKILL.md#independence-from-development),
and [claim-coverage](../claim-coverage/SKILL.md) says how the tests protect each claim.
