# Spec review checklist

Read when reviewing a spec, your own draft or another's, against `spec-writing`.

- [ ] Every claim is one sentence with one shape, uses glossary words only and says what a violation looks like.
- [ ] Every claim states intent and could fail if the design were wrong; none contradicts a requirement or operations
      expectation it cites.
- [ ] Every design claim has its reason beside the check that holds it. Every claim marked `design`, and anything
      Limits or a rule calls a design choice, passes [the boundary test](claims.md#design-claims) with nobody in its
      first two rows to tell, or is marked `design, visible` with a reason that says why it is not promised.
- [ ] Every row of the [visible-outcomes table](visible-outcomes.md) cites the requirement or operations expectation
  that promises it, or reads `design, visible` with its reason under the table. Every outcome an outsider sees has a row
  where that reference asks for one, and no case has two answers.
- [ ] No claim names a response code, and no spec file holds a URL path, the text of a page or message, or a selector.
- [ ] Every claim in the map is held by a file or listed under Limits with the reason. *(The
      `translation-reviewer` agent's item.)*
- [ ] Every fact, assertion, invariant and property cites a claim.
- [ ] Each claim's sentence is written only in the claim map; other files cite its ID.
- [ ] Every domain noun in a claim is in the glossary, or is a stage, evidence or handler name the evidence table
      defines.
- [ ] Every Alloy fact maps to a database constraint or a named operation that keeps it.
- [ ] Every ordering rule is an evidence table, and each piece of evidence has exactly one stage that gives it.
- [ ] Every claim about one run over time is in a temporal Alloy model beside its evidence table, and Limits gives
      its step bound.
- [ ] Every model states what it takes as given and what it gives, and each validating step says what it hands on.
- [ ] Every claim a behaviour model holds passes [the interleaving test](SKILL.md#sort-each-claim-by-shape).
- [ ] Each model has a witness for every outcome that matters.
- [ ] Each decision table has a check that every case has exactly one outcome.
- [ ] No check cites nothing; no check restates the model.
- [ ] Each runnable model's constants follow the constants rule under [Meaningful checks](SKILL.md#meaningful-checks), with the
      reason stated. Review judges the sizes and the reason; whether every planted bug is caught is the checker's
      report.
- [ ] Shared things (domain, pipeline, components) are written once and opened or imported, never copied, and the
      composition files and modelling devices follow [layout.md](layout.md#composition-files) and its
      [shared models](layout.md#shared-models) rules.
- [ ] Each kind of run is a phase once there is more than one. No phase opens another phase's files, directly or
      through another file, and no feature file opens two phases ([the dependency rule](layout.md#phases)).
- [ ] Every claim that reads a phase's environment assumes `wellFormed`, no fact or field multiplicity states any part
      of `wellFormed`, and a `run` finds a well-formed environment ([environment](producers.md#environment)).
- [ ] Each hand-over between phases has a boundary with its bridge claim, the check that every result builds one
      environment, a check for each optional part and a `run` that builds one ([boundary](producers.md#boundary)). Each
      row of its mapping names the right part.
- [ ] Each value that one feature or a mechanism gives and another feature takes as given, inside one kind of run, has a
      claim in the [composition file](layout.md#composition-files).
- [ ] No shared model names a feature or a consumer, and no consumer holds a free field for a value a producer gives
      ([producers.md](producers.md#consumer)).
- [ ] The spec holds no history: each reason sits beside what it explains, in the present tense, and no file holds
      decisions, traces, planted bugs, check results, a claim's earlier wording, issue links, plans for later, a
      list of retired claims or a retired ID ([retiring a claim](claims.md#retiring-a-claim)).
- [ ] Limits list what is out of scope and the sizes the checks used, and say which results were sampled.
- [ ] Nothing in the spec is implementation code or names a table, endpoint, library, framework or test seam.
