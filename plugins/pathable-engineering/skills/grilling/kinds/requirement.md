# Kind: requirement

A durable contract that says what a user, API client or auditor can rely on. The `formal-specs` plugin's
`requirement-writing` skill says what one holds.

**Settles**: who depends on the behaviour, under which conditions, what success and failure look like, why the
obligation exists, and how it will be verified.

**Treats as fixed**: every other accepted requirement. A conflict with one is a question for the person, never a silent
change.

**Never decides**, and parks for its owner:

- a need only an operator, on-call or the team shipping a change would have to be told about: an operations
  expectation;
- how an outcome is reached, where the outcome alone would do: a design claim in a spec, or a delivery when the
  repository keeps no specs;
- module division, interfaces, libraries or test seams: a delivery.

## Default design tree

1. **Consumer**: who depends on this, and what they do with it.
2. **Conditions**: when the obligation applies, and when it does not.
3. **Outcomes**: what success looks like, and each failure outcome the consumer sees.
4. **Reason**: why the obligation exists, and any regulation, architecture decision record or further reading a reader
   needs.
5. **Verification**: the evidence categories that will show the contract holds.

**Next step**: `/formal-specs:write-requirement`.
