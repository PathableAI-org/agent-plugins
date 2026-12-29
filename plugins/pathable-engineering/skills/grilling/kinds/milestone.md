# Kind: milestone

A planned release: a goal, the guarantees every epic in it keeps, and the epics that reach it, in order.

**Settles**: the goal and who it is for, the outcomes, the guarantees, the epics and the order between them, the
completion boundary, and any decision below whose owner the repository does not keep.

**Treats as fixed**: the accepted requirements and merged specs it builds on, and the milestones it depends on, as
finished.

**Never decides**, and parks for its owner:

- what someone who relies on it would have to be told about before it changed, an operator or the team shipping a change
  included, when the repository keeps requirements: a requirement;
- a design claim, when the repository keeps specs: a spec;
- one epic's implementation plan: that epic's delivery, as a question in its draft.

When the repository does not keep the requirement or spec owner, the milestone settles the decision with the person and
the milestone description records it, as [Sorting and parking](../SKILL.md#sorting-and-parking) says.

## Default design tree

1. **Goal**: what the milestone makes possible, and for whom.
2. **Outcomes**: what a consumer or contributor can do once it is done.
3. **Guarantees**: the testable statements every epic in it keeps true.
4. **Epics**: the epics that reach the outcomes, and the order between them.
5. **Completion boundary**: what must be true for it to be done, and what may follow later.
6. **Out of scope**.

**Next step**: `/pathable-engineering:to-milestone`.
