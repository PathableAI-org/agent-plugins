---
name: plan-verification
description: Use before implementing a change, or when writing acceptance criteria or verification claims, to decide what evidence would show the change meets its requirements and what the change puts at risk, or before adding or removing a test-only route, switch or hook (a test seam).
---

# Plan verification for a change

Confidence in a change comes from checks against the product's definition (its accepted requirements), not from the
amount of testing. Conformance evidence shows the product meets its definition. Implementation evidence shows a module
keeps its contract. Both are useful; only the first establishes the product. For the reasoning behind these steps, use
the `verification-principles` skill.

**The repository wins.** If the repository has its own verification guidance (an evidence-channel list, a claim
format, risk tiers, a verification plan section in its requirements), find it first and use its names, formats and
commands. These steps supply the judgment; the repository supplies the vocabulary.

## Accepted claims

An **accepted claim** is a sentence that the repository has accepted and that its tests protect, with an ID of its own.
"What a claim is" in `requirements:claim-coverage` has the rules:

- where the repository keeps a spec, a numbered claim of that spec, which names the requirement it serves, if any;
- where it keeps requirements and no spec, an acceptance criterion of an accepted requirement;
- where it keeps neither, there are none.

A claim or an acceptance criterion written for one change, in an issue, a task or a pull request, is never one.

## Steps

1. **Find the definition.** Locate the requirements, acceptance criteria or issue scope the change touches. If none
   exist, or a part cannot be checked, report the gap to the person. Do not invent requirements, and do not write tests
   to stand in for missing ones. When the repository has an accepted spec for the feature, its claims are part of the
   definition: take each expected observation from the claim and its named examples. When a requirement has a
   Verification Plan, start from it: it names the external evidence the requirement expects. A plan a person waived is
   not a gap, and neither is a missing plan where the repository does not ask for one.

   **What the evidence cites.** An automated test, end-to-end tests included, cites the
   [accepted claim](#accepted-claims) it protects. A test of a module's own contract that protects no claim cites
   nothing, and its title states the rule it protects: "Claim or implementation rule" in `requirements:claim-coverage`
   tells the two apart. A behaviour that a requirement promises and no claim states is a gap: report it to the person
   ("Missing claims" in [role-common](../role-common/SKILL.md#missing-claims)). Evidence outside the automated tests,
   such as a manual accessibility review, cites the requirement (`requirements:acceptance-evidence`).

   **Never an ID that only an issue or pull request defines.** With a spec or without one, no committed test carries
   such an ID, for example the number of a verification claim or of an issue's own acceptance criterion. Its title says
   the rule in words. An existing test that carries one is an advisory finding, and the ID goes when a change touches
   that test.
2. **Write each claim as consumer, claim, meaningful violation.** Who depends on the behaviour, what they rely on,
   under which conditions, and what a real violation would look like. State the conditions as carefully as the
   outcome. Give each claim its expected observation, the concrete value or state, taken from the requirement and not
   from existing code. Settle an ambiguous claim with the person now: an implementer working against an ambiguous
   check is the case most likely to bend the check instead of meeting it.
3. **Choose the observation and channel.** Pick the interface the consumer depends on: accessible roles, names and
   states for users; requests and responses for API clients; the packed artifact for package consumers; the signals that
   show what a requirement promises to operators. Pick the channel that can actually observe the fact. A build does not
   prove keyboard behaviour, a DOM snapshot does not prove rendering, and a source diff does not prove the published
   artifact. When the plan adds or removes a test-only route, switch or hook, follow [test-seams.md](test-seams.md).

   **Code that only configures a library.** When the product's code only configures a third-party library, the durable
   test checks what the code gives the library, not what the library then does. A check that runs once shows that the
   library does what the code expects of it. An accepted claim that depends on how an outside system really behaves
   still needs an end-to-end test, as `requirements:claim-coverage` says.
4. **Choose the technique.** Decide how the cases are chosen, from cheapest to heaviest:
   - **Examples** when the claim names specific decisions or cases.
   - **Generated inputs** when the claim's conditions describe a set ("any valid date", "every tenant", "for all
     amounts"), the code converts between forms, there is an independent answer to compare against (an old version,
     a simpler implementation, a model), or the input space is large or awkward. Examples only sample such a claim.
   - **Generated sequences of operations** when the claim is about a stateful contract: what holds after any order of
     creates, updates, deletes or events.
   - **A design model checked across every interleaving** when the risk is in a protocol's design itself, such as
     concurrent actors, retries or distributed state, before or beside the code.

   For the two generated techniques, use the `property-testing` skill; for a design model, use the `design-models`
   skill. Say in the observation which technique each
   claim uses, and keep named examples beside a property for the decisions it would hide.
5. **Decide durable or one-off.** For each claim, say whether its check stays in the repository or runs once with its
   result in the pull request.

   **An accepted claim is settled.** The protection of an [accepted claim](#accepted-claims) is durable: do not ask the
   person, and name the claim ID where a consumer would go. Plan a new test only for what no existing test protects. The
   `requirements:claim-coverage` skill says what a claim needs, where to protect it, how a test cites it and who accepts
   leaving one unprotected.

   **Everything else** is durable only when you can name the consumer that depends on the claim continuing, and no
   existing check already shows it. Default to one-off. Tooling used only as part of CI infrastructure (check scripts,
   CI helpers, generators a check runs) gets one-off evidence, never durable tests. Comparing old and new output, a
   mutation run or a scratch script is often the strongest evidence for a change and needs no permanent test. Ask the
   person about durable tests as their own question, never inside a batch, and recommend one-off unless a consumer is
   named.
6. **Label the evidence kind.** Ask: would this check stay valid, unchanged, if the code were rewritten to the same
   requirements? Yes is conformance; no is implementation. Implementation evidence stands in for conformance only by a
   person's recorded decision. An accepted claim needs no such decision: the smallest check that would fail for it shows
   the claim, whichever kind it is. It shows the claim, not the whole requirement behind it.
7. **Scope by risk.** Decide what the change puts at risk from the change itself, in a way someone else could repeat.
   Your belief about what it affects may add checks, never remove them. A change to something everything depends on
   puts everything at risk. Say what you are not checking and why.
8. **Decide runtime.** For each claim, say whether there is a runtime signal an operator could watch, or why not. An
   operator need with no accepted requirement behind it is a gap in the definition, where the repository keeps
   requirements: report it to the person.
9. **Plan to see each new check fail.** Name the deliberate, realistic break you will use to show it can fail.
10. **Name the limits.** What inputs, dependencies, environments or outcomes the planned evidence does not exercise.
11. **Name the protected evidence.** List the existing tests, fixtures, snapshots and scenarios that encode accepted
    behaviour this change must keep. They, and the confirmed claims, change only by a person's decision.

## Output

A short table the person can approve before implementation, in the repository's claim format if it has one:

| Claim | Meaningful violation | Observation | Channel | Kind | Lifetime | Limits |
| ----- | -------------------- | ----------- | ------- | ---- | -------- | ------ |

Follow it with: the protected evidence, what is at risk and how it will be checked, what is deliberately not checked
and why, and any gaps in the definition. Keep the plan proportionate. A one-line fix needs one or two rows, not a
matrix; there is no required count of happy, edge and error cases.

## Do not

- Count tests, or aim for coverage, as the measure of the plan.
- Plan a durable test because code exists, because a layer exists or because a branch is uncovered. A durable test
  needs an accepted claim it protects or a consumer who depends on its claim.
- Plan durable tests that assert logs, spans or other telemetry. Telemetry is observed, not tested.
- Weaken, skip or delete an existing check to make room for the change unless a person approved a change to the
  definition. Otherwise it is a suppression.
- Plan behaviour that users could reach before it is finished. Keep it out of reach, or order the steps so each
  leaves a coherent product.

When the plan is written, the `review-evidence` skill is the check on the tests that implement it.
