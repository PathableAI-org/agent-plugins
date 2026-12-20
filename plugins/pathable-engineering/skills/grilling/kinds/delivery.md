# Kind: delivery

The plan for one epic: how a change is built and shown to be done. It never changes behaviour an accepted
document owns.

**Settles**: the scope, the implementation plan (module division, interfaces between modules, what is reused, order,
migration and rollback), the verification seams and the completion evidence, plus any decision below whose owner
the repository does not keep.

**Treats as fixed**: the accepted requirements, accepted operations expectations and merged specs the delivery meets.

**Never decides**, and parks for its owner:

- behaviour a user, API client or auditor would have to be told about before it changed, when the repository keeps
  requirements: a requirement;
- a need an operator or the team shipping a change would have to be told about, when the repository keeps operations
  expectations: an operations expectation;
- a property the design must keep that nobody outside the team relies on, when the repository keeps specs: a spec.

When the repository does not keep that owner, the delivery settles the decision with the person and the epic records
it, as [Sorting and parking](../SKILL.md#sorting-and-parking) says.

## Default design tree

1. **Outcome**: the capability the delivery gives, and which accepted documents it meets.
2. **Consumer**: who needs it and why, or internal work.
3. **Scope** and **Out of scope**.
4. **Dependencies**: what blocks starting, kept apart from what blocks release.
5. **Implementation approach**: module division, the interfaces between modules, what is reused, and any ordering,
   migration or rollback concern.
6. **Verification**: the seams that show each outcome.
7. **Risk**: a recommended tier, when the repository has risk tiers.
8. **Completion evidence**: follows from the earlier answers; confirm it last.

**Next step**: `/pathable-engineering:to-epic`.
