# Test seams

The `plan-verification`, `review-evidence`, `grilling` and `drift-review` skills share this file with the `formal-specs`
plugin's `acceptance-evidence`, `claim-coverage`, `operations-writing`, `requirement-writing` and `spec-writing` skills
and its reviewer agents. Read it when a plan, a contract, evidence or a review involves a test-only route, switch or
hook.

A **test seam** is a route, switch, hook or fixture endpoint in shipped code that exists only so a test can observe or
set up something. It is scaffolding for a slice that has no production path to observe yet. A seam in the general
sense, any point where a check observes the system as in the `grilling` skill, is not a test seam unless it exists only
for tests.

## Rules

1. A test seam exists only while no production path, and no signal an accepted contract names, shows the same fact.
   Before adding one, check whether a production path, a requirement's interface or an operations expectation's
   signal already shows the fact; when one does, use it instead.
2. No requirement, operations expectation or spec names a test seam, its path or its switch. A contract that
   needs the fact names the need; the seam is how a test reaches it for now.
3. The delivery issue that adds a test seam states its removal condition: the production path or contract signal that
   replaces it, and the delivery that brings it.
4. The repository lists every open test seam, with its removal condition, where the `## Test seams` section of its
   planning file (`.agents/planning.md`) says. Without that section, ask the person where the list goes before adding
   a seam.
5. Evidence that observes or sets up through a test seam names the seam as a limit: what it shows, and that a production
   path does not yet show it. When the seam goes, the evidence moves to the production path in the same change.
6. Containment that keeps test seams unreachable in production, such as an ingress rule that blocks their paths, lasts
   while any test seam exists, and goes with the last one.

A seam whose removal condition is met is drift: the `drift-review` skill reports it.
