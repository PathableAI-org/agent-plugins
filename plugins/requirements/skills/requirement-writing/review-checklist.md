# Review checklist

Read this before you send a requirement to review, and when you review one. Shared by the `requirement-writing` and
`operations-writing` skills and the `requirements-reviewer` agent.

First read the `## Requirements` section of the planning file for its [classifications and options](classifications.md).
An item about a choice the section leaves at its default does not apply: raise no finding, no question and no advice
about a missing classification, Verification Plan, waiver or retired folder.

An item that names a severity fixes it. For any other item, the reviewer's own rule decides whether a finding is
blocking.

## The contract

- [ ] **Boundary.** Each new or changed criterion passes [the boundary test](SKILL.md#the-boundary-test) by itself: the
      review names who would have to be told before it changed, and finds no criterion that states a mechanism. A
      criterion that fails, because nobody would have to be told or because it states a mechanism, is a question for the
      person, not a finding: name the criterion, who would have to be told, and the outcome stated without the
      mechanism. Only the person says what is promised.
- [ ] **Classification.** Only when the planning file lists classifications. The requirement has at least one of them
      and no other, at most one that sets a folder, and it follows the folder, ID format, template and extra fields its
      classifications give.
- [ ] **Right classification.** Only when the planning file says who relies on each classification. Every obligation, in
      any section, belongs to one of the requirement's classifications, as [Which
      classification](classifications.md#which-classification) says. One that does not is a question for the person, not
      a finding: name it, who would have to be told, and the classification whose requirement would state it.
- [ ] **Spec citations.** No spec file, claim ID or spec work is cited. A citation is blocking.
- [ ] **Test seams.** No test seam is named.
- [ ] **One contract.** The file holds one coherent contract; any split is independently adoptable.
- [ ] **ID.** The ID follows the planning file's format and was never used before, by a file that is gone included ([Git
      history](ids-and-lifecycle.md#the-next-free-id) shows it). A changed requirement that is still the same promise to
      the same people keeps its ID; one that became a different obligation has a new one.
- [ ] **Dependencies.** They are hard prerequisites only, with none missing, circular or retired.
- [ ] **Overlap.** Search every active requirement under the [requirement
      roots](classifications.md#the-requirement-roots) for duplicates and conflicts, and the retired folder, when there
      is one, for supersession and dependencies on retired requirements.
- [ ] **Changes to accepted requirements.** Diff each file against its old path at `base`. Match a file that has no old
      path there (a scratch copy outside the repository, or an unstaged move) to the accepted file with the same ID
      under the requirement roots at `base`, and compare against that. Name each changed obligation, the dependents it
      affects, and evidence that cites the ID and may no longer hold (search the repository for the ID).
- [ ] **Moved rules.** For each sentence that left the Description, name the criterion, definition, limit or glossary
      entry that now states each of its [rules](ids-and-lifecycle.md#rules-in-an-accepted-description). A rule that none
      of them states, or that they state for fewer cases, is a question for the person, not a finding: quote the rule,
      and say what is no longer promised.
- [ ] **Verification Plan.** Only when the plan is [turned on](verification-plans.md). It names external evidence
      categories, claims and limits, or records a person's waiver. A requirement with neither is a finding.
- [ ] **Waivers.** Only when the plan is turned on. A recorded human waiver of a plan is respected, not re-flagged. A
      waiver with no person's reason is a finding.
- [ ] **Retiring.** A retired requirement moves to the retired folder with its reason. When there is no such folder, its
      file is deleted, which is no finding, and nothing active depends on it or links to it.
- [ ] **Authority.** There are no status fields, evidence inventories, test steps, or invented sources or approvals.
- [ ] **Confidentiality.** No client or partner is named anywhere in the file, its links or its filename.
- [ ] **No design.** No design detail or implementation is stated.
- [ ] **Outcomes.** Consumer, conditions, and success and failure outcomes are stated; every criterion names a
      meaningful violation.
- [ ] **The whole contract.** The acceptance criteria state every obligation, condition and exception. One stated only
      in Sources, or only in a shared context document, is blocking: name the rule, and suggest the criterion that would
      state it. A definition or a limit is no obligation by itself, and needs no criterion of its own.
- [ ] **Description.** It [states none of the contract](SKILL.md#sections). Report each obligation, condition or
      exception in it, whether or not a criterion states it too: quote it, and name the criterion that states it, or
      suggest the one that would. The finding is blocking when either of these holds, and otherwise advisory:
      - the change adds or rewords the sentence;
      - no criterion states the rule, and the repository [keeps no spec](../claim-coverage/SKILL.md#what-a-claim-is).
- [ ] **Definitions.** A term or a limit that only this requirement uses is under Definitions, or in the section that a
      classification adds for limits, and a term that another requirement or a spec uses too is in the glossary. One in
      the Description is a finding, advisory when the change leaves its sentence as it was. A definition states no
      obligation.
- [ ] **Criterion IDs.** Only when the repository keeps no spec. Each criterion has [an
      ID](ids-and-lifecycle.md#criterion-ids) of its own, written out. A criterion that is still the same promise keeps
      its ID, and no ID was used before for another one, a criterion that is gone included.
- [ ] **Sources.** The section meets [sources.md](sources.md): links only, no decision history, a regulatory duty links
      its regulation, nothing invented. A missing section is a finding only on a requirement that `sources.md` requires
      to link its regulation. An entry that is not a link a reader needs, such as decision history, is a finding.
- [ ] **Rationale.** It says why the obligation exists and, when a regulation is involved, whether it is a direct duty,
      a product decision informed by the regulation or a client practice.
- [ ] **Writing guide.** The requirement passes the review checklist of the writing guide that each of its
      classifications names. Where that guide and this checklist differ, [What a classification
      gives](classifications.md#what-a-classification-gives) says which holds.

Missing implementation or evidence is not by itself a defect in a clear contract, and neither is a missing optional
section.

## Wording

Open `rule-writing`'s [checks](../rule-writing/pairs.md) on every review. Check each definition and each sentence of the
acceptance criteria that the change adds or rewords, which is every one of them in a new contract. A sentence the change
leaves as it was is not a wording finding. That limit holds for this part only.

Judge each sentence in its place, with the rest of the contract, the glossary and the contracts it depends on or serves.
It has two readings when its words mean two things there and the outcome of some case differs between them. Name that
case. A case that no sentence settles, or that is listed under Open questions, is a gap in the contract and not a second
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
