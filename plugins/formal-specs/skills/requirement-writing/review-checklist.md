# Review checklist

Read this before you send a requirement or an operations expectation to review, and when you review one. Shared by the
`requirement-writing` and `operations-writing` skills and the `requirements-reviewer` and `operations-reviewer` agents.

Below, a **contract** is a requirement or an operations expectation, and its **root** is the folder the planning file
names for its kind. An item that names a severity fixes it. For any other item, the reviewer's own rule decides whether
a finding is blocking.

## Every contract

- [ ] **Boundary.** Each new or changed criterion passes [the boundary test](SKILL.md#the-boundary-test) by itself: the
      review names who would have to be told before it changed, and finds no criterion that states a mechanism. A
      criterion that fails, because nobody in the test's first two rows would have to be told or because it states a
      mechanism, is a question for the person, not a finding: name the criterion, who would have to be told, and the
      outcome stated without the mechanism. Only the person says what is promised.
- [ ] **Spec citations.** No spec file, claim ID or spec work is cited. A citation is blocking.
- [ ] **Test seams.** No test seam is named.
- [ ] **One contract.** The file holds one coherent contract; any split is independently adoptable.
- [ ] **ID.** The ID follows the planning file's format, is unique across active and retired contracts and is never
      reused.
- [ ] **Dependencies.** They are hard prerequisites only, with none missing, circular or retired.
- [ ] **Overlap.** Search the whole active tree under the root for duplicates and conflicts, and the retired folder for
      ID reuse, supersession and dependencies on retired contracts.
- [ ] **Changes to accepted contracts.** Diff each file against its old path at `base`. Match a file that has no old
      path there (a scratch copy outside the repository, or an unstaged move) to the accepted file with the same ID
      under the root at `base`, and compare against that. Name each changed obligation, the dependents it affects, and
      evidence that cites the ID and may no longer hold (search the repository for the ID).
- [ ] **Verification Plan.** It names external evidence categories, claims and limits, or records a person's waiver.
- [ ] **Waivers.** A recorded human waiver of a verification plan is respected, not re-flagged. A waiver with no
      person's reason is a finding.
- [ ] **Authority.** There are no status fields, evidence inventories, test steps, or invented sources or approvals.
- [ ] **Confidentiality.** No client or partner is named anywhere in the file, its links or its filename.

Missing implementation or evidence is not by itself a defect in a clear contract.

## Requirements only

- [ ] **No design.** No design detail or implementation is stated.
- [ ] **Outcomes.** Consumer, conditions, and success and failure outcomes are stated; every criterion names a
      meaningful violation.
- [ ] **The whole contract.** Every obligation, condition and exception is in the Description or the acceptance
      criteria. One stated only in Sources, or only in a shared context document, is blocking: name the rule and suggest
      the Description or the acceptance criterion that states it.
- [ ] **Sources.** The section meets [sources.md](sources.md): links only, no decision history, a regulatory duty links
      its regulation, nothing invented. A missing section is a finding only on a requirement that `sources.md` requires
      to link its regulation. An entry that is not a link a reader needs, such as decision history, is a finding.
- [ ] **Rationale.** It says why the obligation exists and, when a regulation is involved, whether it is a direct duty,
      a product decision informed by the regulation or a client practice.
- [ ] **Operator needs.** No operator need is stated in the requirement; each is an operations expectation. A statement
      only an operator, on-call or the team shipping a change would have to be told about, in any section, is a question
      for the person, not a finding: name it and suggest the operations expectation that would state it.

A missing optional section is not a finding.

## Wording

Open `rule-writing`'s [checks](../rule-writing/pairs.md) on every review. Check each sentence of the Description and the
acceptance criteria that the change adds or rewords, which is every one of them in a new contract. A sentence the change
leaves as it was is not a wording finding. That limit holds for this part only.

Judge each sentence in its place, with the rest of the contract, the glossary and the contracts it depends on or serves.
It has two readings when its words mean two things there, the outcome of some case differs between them, and none of
those texts shows which is meant. Name that case. A case that no sentence settles, or that is listed under Open questions, is a gap in the contract and not a second
reading: judge it by the Outcomes item.

- [ ] **Kind.** Each sentence is of a kind its section holds, as [Wording](SKILL.md#wording) says, and a rule uses one of
      `rule-writing`'s sentence forms.
- [ ] **Checks.** Each sentence passes every check that applies to its kind, and `rule-writing`'s
      ["If" or "when"](../rule-writing/SKILL.md#if-or-when) and [Exceptions](../rule-writing/SKILL.md#exceptions). In a
      criterion, each of these fails:
      - a threshold value (21) or an unnamed condition (23) that is not a named term;
      - several conditions (18) that are not listed under "the following" with a threshold (any, all, exactly one).
- [ ] **Exceptions.** When the outcome differs in the case an exception names, a criterion covers that case.

Report each failure by the check's name, with the sentence. Take the first severity that fits:

1. **Blocking:** careful readers could take the sentence in two ways. Give each reading with its rewrite, and pick none.
2. **A question for the person, not a finding:** the fix depends on what the person meant, or would widen the rule. Give
   each option with its rewrite.
3. **Advisory:** any other failure. Give a rewrite.
