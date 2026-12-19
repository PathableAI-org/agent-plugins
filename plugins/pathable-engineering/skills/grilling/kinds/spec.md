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

1. **One run**: the unit of one run, such as one request, one job or one process start, what it starts with and what
   a completed run gives.
2. **Givens**: what the spec takes as given from other specs or the platform, and what it gives to others.
3. **Serves**: the accepted requirements and operations expectations the spec meets.
4. **Actors**: who and what acts, which of them run at the same time, and who chooses the order of steps.
5. **State**: what is stored, and what each stored thing refers to.
6. **Steps**: the stages one run passes through, how each stage fails and the pipeline's failure policy.
7. **Never**: what must never happen.
8. **Edges**: the edge cases, each as a concrete scenario.

The tool is not a branch of the tree: it follows from the shapes of the accepted claims, as `formal-specs:spec-writing` sorts them.

**Next step**: `/formal-specs:write-spec`.
