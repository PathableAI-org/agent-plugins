# Spec review checklist

Read when reviewing a spec, your own draft or another's, against `spec-writing`.

Each item names a problem to look for and links the rule it checks. An item is met when you find none. Look in the
changed spec files, and wider where the item says so. A **contract** is a requirement of any classification, an
operations expectation included.

**Severity.** A finding is blocking when the spec would mislead a reader, a check proves less than its claim says, or
the spec holds history or contradicts a contract; otherwise it is advisory. An item states a severity only where it is
fixed:

- **Blocking:** the finding is blocking whatever the case.
- **Question:** it goes to the person with the options the item gives, and is not a finding. **The two answers** are the
  ones under [design claims](claims.md#design-claims): promise it, or keep it free to change.

When several agents review one spec, [who-reports.md](who-reports.md) says which of them raises what.

## Claims

- [ ] **Claim form.** A claim that is more than one sentence, has two shapes, or names no violation
      ([claims](SKILL.md#claims)).
- [ ] **Claim words.** A domain word that is neither in the glossary nor a stage, evidence or handler name the evidence
      table defines, or an implementation noun ([claims](SKILL.md#claims)).
- [ ] **Response code.** A claim that names one ([rules](visible-outcomes.md#rules)). Blocking.
- [ ] **Intent.** A claim that restates the design or could not fail if the design were wrong ([restating the
      table](decision-tables.md#a-claim-that-restates-the-table)).
- [ ] **Rule patterns.** A claim the change adds or rewords that fails one of the `requirements:rule-writing` checks
      that apply to claims ([claims](SKILL.md#claims)). The finding names the check and gives a rewrite. Advisory,
      except that a claim careful readers could take in two ways is blocking: give each reading, with a case that tells
      them apart. A failure that another item covers goes under that item.
- [ ] **Sentence place.** A claim's sentence written outside the claim map ([claims](SKILL.md#claims)).
- [ ] **Held claim.** A claim that no file holds and Limits does not list with the reason ([meaningful
      checks](SKILL.md#meaningful-checks)).
- [ ] **Known claim ID.** A claim ID that a spec file cites and no claim map holds. Search every claim map under the
      spec root ([retiring a claim](claims.md#retiring-a-claim)).

## Contracts and design choices

For each claim and each visible-outcomes row, and for each ID it serves, read the accepted text of that contract, its
description, definitions and acceptance criteria, beside the claim or row, and compare them word by word.

- [ ] **Served ID.** An ID under Serves that is retired, or that exists under none of the requirement roots. Blocking.
- [ ] **Cited contract.** A claim or visible-outcomes row that contradicts a contract it cites
      ([parts](SKILL.md#parts-of-a-spec)). Blocking: the contract changes first, or in the same pull request.
- [ ] **Uncited contract.** A claim, visible-outcomes row, rule, reason or limit that contradicts a contract the spec
      does not cite. List the kinds of value the slice emits, prints, logs or stores, such as addresses, credentials,
      identifiers and log content, from its claims, rules, reasons and Limits. Search every active contract under the
      requirement roots for each kind. Blocking; cite both places. Without a root, say so in an advisory finding and
      read only the contracts the claims cite.
- [ ] **Beyond the contract.** Any part of a claim that the text it serves does not promise, however sensible it is: a
      claim about every booking says more than a contract about some bookings ([a served sentence bounds the
      claim](claims.md#design-claims)). Question: split it off as a visible design claim, with the two answers.
- [ ] **Visible design.** A claim marked `design`, or anything Limits or a rule calls a design choice, that someone
      would have to be told about by the boundary test, such as one that fixes what an API client may rely on ([design
      claims](claims.md#design-claims)). Question: the two answers.
- [ ] **Design reason.** A design claim with no reason beside the check that holds it ([design
      claims](claims.md#design-claims)). Blocking. A `design, visible` claim whose reason leaves out why it is not
      promised is a finding too, by the severity test above.
- [ ] **False promise.** A reason that says a choice is promised, required or guaranteed while Serves cites nothing that
      promises it ([design claims](claims.md#design-claims)). Blocking.

## Visible outcomes

- [ ] **Row source.** A row that names neither a contract nor `design, visible`, or a design row with no reason under
      the table ([rules](visible-outcomes.md#rules)). Blocking.
- [ ] **Beyond the row's contract.** A row that says more than the text it serves ([rules](visible-outcomes.md#rules)).
      Question: the two answers.
- [ ] **Missing row.** An outcome an outsider sees with no row where the [rules](visible-outcomes.md#rules) ask for one.
- [ ] **Two answers for a case.** A case that the rows answer in two ways ([rules](visible-outcomes.md#rules)).

## Models and checks

For **Restating check**, **One outcome** and **Witness**, the finding gives a stronger wording: an intent claim that a
wrong design would break.

- [ ] **Order.** An ordering rule that is not an evidence table, an entry point of the run that the table leaves out, or
      a piece of evidence that no stage or more than one stage gives ([rules](evidence-tables.md#rules),
      [pipelines](layout.md#pipelines)).
- [ ] **Run over time.** A claim about one run over time that is not in a temporal Alloy model beside its evidence table
      ([one run over time](evidence-tables.md#one-run-over-time)).
- [ ] **Interleaving.** A claim the behaviour model holds that fails [the interleaving
      test](SKILL.md#sort-each-claim-by-shape).
- [ ] **Fact source.** An Alloy fact that maps to neither a database constraint nor a named operation that keeps it
      ([models](SKILL.md#models)).
- [ ] **Uncited check.** A fact, assertion, invariant or property that cites no claim, an observation, witness or
      scenario test that cites neither a claim nor an outcome, or one added to exercise an action rather than to hold a
      claim ([meaningful checks](SKILL.md#meaningful-checks)).
- [ ] **Restating check.** A check that restates the model ([meaningful checks](SKILL.md#meaningful-checks)).
- [ ] **One outcome.** A decision table with no check that every case has exactly one outcome
      ([checks](decision-tables.md#checks)).
- [ ] **Witness.** An outcome that matters with no witness, a check with no witness beside it, or a scope that allows an
      empty world ([models](SKILL.md#models)).
- [ ] **Bent model.** A guard or fact that rules out the bug the claim is about, a collaborator that never fails, an
      atomic step that hides a race the claim is about, or a model that mirrors code instead of the claim
      ([models](SKILL.md#models)).
- [ ] **Givens and gives.** A model that does not state what it takes as given and what it gives, or a validating step
      that does not say what it hands on ([models](SKILL.md#models)).
- [ ] **Constants.** A runnable model whose constants break the constants rule, or whose header does not say why they
      suffice ([meaningful checks](SKILL.md#meaningful-checks)).

## Shared files

- [ ] **Copies.** A signature, enum, evidence row or component behaviour written in two places instead of opened or
      imported ([rules](layout.md#rules)). Search the whole spec root for each one the slice declares, and cite both
      places. A copied signature, enum or evidence row is blocking. Without a spec root, say so in an advisory finding
      and search only the files you review.
- [ ] **Composition file.** A composition file, or a claim that belongs in one, that breaks its
      [rules](layout.md#composition-files). That includes a value one feature or a mechanism gives and another feature
      takes as given, inside one kind of run, with no claim there.
- [ ] **Shared model.** A shared model with no witness of its own, or a modelling device written as a fact ([shared
      models](layout.md#shared-models)).
- [ ] **Named consumer.** A shared model that names a feature or a consumer outside a design reason. A pipeline's stage
      and handler rows do not count ([kinds of file](layout.md#kinds-of-file)). Read every shared model the slice opens.
      Blocking.
- [ ] **Free field.** A consumer that holds a field of its own for a value a producer gives
      ([consumer](producers.md#consumer)). Read every shared model the slice opens. Blocking.

## Phases

These apply when the spec has more than one kind of run. Follow each `open` line through the files it opens. Each item
but the first is blocking.

- [ ] **Phase for each run.** A kind of run that is not a phase of its own ([phases](layout.md#phases)).
- [ ] **Phase isolation.** A file outside `system/` that reaches two phases, a feature file included
      ([phases](layout.md#phases)).
- [ ] **Assumed environment.** A claim that reads the environment without assuming `wellFormed`, or a fact or field
      multiplicity that states part of `wellFormed` ([environment](producers.md#environment)). Every check passes over
      such a fact, so only a reader finds it.
- [ ] **Environment witness.** An `environment.md` with no `run` that finds a well-formed environment
      ([environment](producers.md#environment)).
- [ ] **Missing boundary.** A hand-over between phases with no boundary, or a boundary with no bridge claim or no `run`
      that builds a well-formed environment ([boundary](producers.md#boundary)).
- [ ] **Boundary mapping.** A boundary with no check that every result builds one environment, or with that check
      written as `some e: Environment`; an optional part with no check that a supplied value arrives; or a mapping row
      that names the wrong part ([boundary](producers.md#boundary)).

## Text

- [ ] **History.** A decision, a trace, who or when, a planted bug or check result, a claim's earlier wording, a list of
      retired claims, a retired ID, an issue link or a plan for later work; or a reason that is not in the present tense
      beside what it explains ([no history](SKILL.md#no-history)).
- [ ] **Limits.** Limits that leave out what is out of scope, or a size or step bound a check used; that do not say
      which results were sampled, or say a sampled one proved something; or that list a check that restates the model
      ([parts](SKILL.md#parts-of-a-spec), [meaningful checks](SKILL.md#meaningful-checks)).
- [ ] **Leaks.** Implementation code, a type definition, a table, endpoint, library or framework, a URL path, the text
      of a page or message, a selector or a test seam, anywhere in the spec
      ([independence](SKILL.md#independence-from-development), [rules](visible-outcomes.md#rules)).
