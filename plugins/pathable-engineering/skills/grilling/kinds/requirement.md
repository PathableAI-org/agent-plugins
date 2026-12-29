# Kind: requirement

A durable contract that says what someone who depends on the system can rely on: a user, an API client, a caller of a
package, an auditor, an operator or the team shipping a change. The `requirements` plugin's `requirement-writing` skill
says what one holds.

**Settles**: who depends on the behaviour, under which conditions, what success and failure look like, and why the
obligation exists. When the planning file lists classifications, also which of them the requirement has. When it turns
the Verification Plan on, also how the obligation will be verified.

**Treats as fixed**: every other accepted requirement. A conflict with one is a question for the person, never a silent
change.

**Never decides**, and parks for its owner:

- how an outcome is reached, where the outcome alone would do: a design claim in a spec, or a delivery when the
  repository keeps no specs;
- module division, interfaces, libraries or test seams: a delivery;
- the signal, alert, dashboard or tool that meets an operator's need: a delivery.

## Default design tree

1. **Consumer**: who depends on this, and what they do with it.
2. **Conditions**: when the obligation applies, and when it does not.
3. **Outcomes**: what success looks like, and each failure outcome the consumer sees.
4. **Reason**: why the obligation exists, and any regulation, architecture decision record or further reading a reader
   needs.
5. **Classification**, only when the planning file lists classifications: which of them the requirement has, and what
   each one's extra fields and writing guide ask for.
6. **Verification**, only when the planning file turns the Verification Plan on: the evidence categories that will show
   the contract holds.

**Next step**: `/requirements:write-requirement`.
