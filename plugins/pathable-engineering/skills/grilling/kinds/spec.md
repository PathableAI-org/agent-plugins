# Kind: spec

A feature's formal spec: claims, a glossary and checked models, written before development. The `formal-specs`
plugin's `spec-writing` skill says what one holds.

**Settles**: the design claims that meet the accepted contracts: the actors, what is stored, the steps a request or job
passes through, what must never happen and how the design behaves at its edges.

**Treats as fixed**: the accepted requirements and operations expectations the spec serves.

**Never decides**, and parks for its owner:

- an outcome a user, API client or auditor would have to be told about before it changed: a requirement;
- a need an operator or the team shipping a change would have to be told about: an operations expectation;
- module division, interfaces between modules, libraries or code layout: a delivery.

## Default design tree

1. **Serves**: the accepted requirements and operations expectations the spec meets.
2. **Actors**: who and what acts, and which of them run at the same time.
3. **State**: what is stored, and what each stored thing refers to.
4. **Steps**: the steps a request or job passes through.
5. **Never**: what must never happen.
6. **Edges**: the edge cases, each as a concrete scenario.

**Next step**: `/formal-specs:write-spec`.
