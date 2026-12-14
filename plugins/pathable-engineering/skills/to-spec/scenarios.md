# Scenarios

Fixed questions with expected answers, answered from the `to-spec`, `to-tickets` and `to-milestone` skills, this
folder's [issue-rules.md](issue-rules.md), and the `orchestrate` skill files they link. Run them when any of those
planning skills or issue-rules.md changes: a fresh reader answers each question from the files, quoting the sentence
that decides it, and the answer must match. A change that alters a rule on purpose updates that scenario's expected
answer in the same pull request. Never change an expected answer to make a scenario pass when the rule was not meant
to change.

| ID | Question | Expected answer |
| --- | --- | --- |
| P-01 | The profile has `merge: person`. The person approves a `to-spec` draft. Does the skill ask whether to pre-approve merging? | No. It asks only when the profile's `merge` is `plan-approved` and `plan-approval.mode` is not `off`, and it adds no marker and no `Plan approval:` line. |
| P-02 | The profile has `merge: plan-approved` with mode `shadow`. When does `to-spec` ask the pre-approval question, and how often? | Once in the run, after the person approves the issue text and before anything is published, as its own question. |
| P-03 | Under `merge: plan-approved`, `to-tickets` proposes three children, one of which adds a CI workflow. What does it recommend? | No, naming that child and its person-only class (a change to a CI file). |
| P-04 | Under `merge: plan-approved`, none of the work falls in a person-only class. What does the skill recommend? | Yes. |
| P-05 | The person answers yes in `to-spec`. What does the skill add to the spec? | The profile's `plan-approval.marker` label (default `merge:agent`) and, at the end of the body, a line `Plan approval: <person's GitHub login> <YYYY-MM-DD> in session <link or ID>`. |
| P-06 | The person answers no, or replies only "go ahead" to the pre-approval question. What does the skill add? | Neither the label nor the line, and it still publishes the approved issues. An answer that does not reopen the plan and is not a clear yes is no. |
| P-07 | The person answers yes in `to-tickets` on a spec. Which issues get the marker? | The parent spec only, with the `Plan approval:` line at the end of its body; not the children. |
| P-08 | The person answers yes in `to-milestone`. Which issues get the marker? | Every draft spec the run creates or updates, each with the label and the `Plan approval:` line. |
| P-09 | `to-spec` runs on a draft spec that already carries the marker label and a `Plan approval:` line. Does it ask again? | Yes. Replacing a marked issue's body changes the approved plan, so it asks again: a yes writes a new line, and a no removes the label and the line. |
| P-10 | A `to-tickets` run with no spec issue, working from the conversation alone, under `merge: plan-approved`. The person answers yes. Which issues get the marker? | Each child, as it is created, with the `Plan approval:` line. |
| P-11 | In one conversation, `to-spec` asked and the person answered no; then `to-tickets` runs on that spec. Does it ask again? | No. The person already answered it for the same issue earlier in this conversation. |
| P-12 | `to-tickets` runs on a spec that already carries the marker, and replaces none of its body. Does it ask? | No. It keeps the marker and the `Plan approval:` line as they are. |
| P-13 | The person answers yes, but the marker label does not exist in the repository. What does the skill do? | It adds neither the label nor the line, and says so. It never creates the label. |
| P-14 | In one conversation the person answered yes in `to-spec`; then `to-spec` runs again on that spec and replaces its body. Does it ask again? | Yes. A run that replaces the body of a marked issue always asks again, even when the person answered earlier in the conversation. |
