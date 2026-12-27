# Issue rules

Read when writing or changing an issue, or asking for a plan approval. Shared by the `to-epic`, `to-tickets`,
`to-milestone`, `epic-milestone`, `grilling` and `orchestrate` skills. The repository adds to these rules through the
`## Issues` section of its planning file at `.agents/planning.md` ([planning-file.md](../grilling/planning-file.md));
where that section and this file disagree, the section wins for its field. Without the section, issues carry no labels
and no risk tiers, and use the base templates.

## Terms

- **Epic**: a GitHub issue that states one deliverable outcome, its scope and how it is verified, written from the
  epic template by `to-epic`. An issue is an epic when it has no parent, its title does not start with `draft:`, and its
  body has the template's `## Outcome` and `## Verification` headings. An epic that fits one pull request is still an
  epic: it has no child issues and is itself the issue the `orchestrate` skill runs. A larger one is split into child
  issues by `to-tickets`.
- **Child issue**: a sub-issue of an epic that delivers exactly one pull request, ordered against its siblings by native
  blocked-by links. Not "ticket" or "slice" in prose.
- **Draft epic**: an issue with no parent whose title starts with `draft:`, filed by `to-milestone`. Its body only seeds a grilling session, and its
  sub-issues are earlier thinking, not decisions. Comments on a draft outrank its body. No delivery runs on a draft. It
  stops being a draft when `to-epic` retitles it.
- **Milestone**: a GitHub milestone used as a planned release. Its description holds its settled goal, outcomes,
  guarantees and boundaries. Agents act on a milestone only when a person asks.
- **Seam**: a place where an epic's outcome is observed, through one of the repository's evidence channels.

## Writing issues

- An issue names no file path and holds no code snippet. It describes behaviour and public contracts by name. The one
  exception is a trimmed state, type or schema shape from a prototype that states a decision more precisely than prose
  can: inline it within that decision and mark it as coming from a prototype.
- Ordering between issues is a native GitHub blocked-by dependency, and grouping is a native sub-issue. Neither is
  written as prose.
- Apply only the labels the `## Issues` section names, as it says, and the plan-approval marker as
  [Plan approval](#plan-approval) says. With no such field, apply no other label. Leave labels a person put on an
  existing issue. Never create a label: if one the section names, or the marker, is missing, say so.
- Only `to-milestone` sets, reads or mentions a milestone, unless the person asks.
- The repository is unchanged: these skills write GitHub issues, links, comments and milestones only, and only after
  the person approves the draft.
- Keep every template's guidance as HTML comments in the published body.

## Looking facts up

Look facts up rather than asking. Dispatch a read-only subagent (the `Explore` or `general-purpose` agent type) with a
narrow question, on the model the lookup row of the `orchestrate` skill's
[models and effort](../orchestrate/models-and-effort.md#roles) table sets. Do not hand it the plan or ask it to judge
anything. Read the repository's agent guidance for the area, and the documents the planning file and the `## Issues`
section name, and use their vocabulary.

## Risk tiers

When the `## Issues` section names a risk-tier document, every epic, child issue and draft carries a risk tier:
recommend one with every trigger that matched, and the higher tier when it is unclear whether a trigger matches. The
maintainer sets the tier, and only the maintainer lowers it, with the reason recorded in the issue. With no risk-tier
document, leave out every Risk tier section and the tier lines below.

## Seams

A seam's evidence channel comes from the document the `## Issues` section names for evidence channels, or from the
orchestration profile's `docs.evidence-channels`. Whether a seam's check is durable or one-off is decided as the
`plan-verification` skill says.

## Template additions

The `## Issues` section may add sections to the epic, child issue, milestone description and draft templates. Each
addition names its template, its heading, the heading it follows, and its guidance comment. Insert it there, with its
comment, and treat it like the template's own sections.

## Plan approval

The planning skills that ask the person to approve a plan are `to-epic`, `to-tickets` and `to-milestone`. They alone
add or remove the plan-approval marker, as the `orchestrate` skill's
[Rules every loop keeps](../orchestrate/SKILL.md#rules-every-loop-keeps) says.
[Plan approval](../orchestrate/plan-approval.md) says what the marker allows a lead to merge.

Read the repository's orchestration profile at `.agents/orchestration.yml`. Ask the question below only when its
`merge` is `plan-approved` and its `plan-approval.mode` is not `off`. The marker is the profile's
`plan-approval.marker`, default `merge:agent`. Otherwise ask nothing, and add no marker and no `Plan approval:` line.

1. **When.** Ask once in a run, after the person approves the issue text and before anything is published, as its own
   question: "Pre-approve merging this work when its evidence holds?"
2. **Skip.** Do not ask when the run replaces none of the bodies of the issues the answer would mark, and either each
   of them already carries the marker label or the person already answered the question for them earlier in this
   conversation. A skipped question changes no label and no line. A run that replaces the body of a marked issue
   always asks again, because the plan the person approved has changed: a yes writes a new line at the end of the new
   body, and a no removes the label and leaves the line out of the new body.
3. **Recommend.** Recommend no when any piece of the work falls in a
   [person-only class](../orchestrate/plan-approval.md#person-only-classes), including the classes the profile's
   `plan-approval.person-only` adds and the classes its `merge-rules` document names as person-only; name the piece and its class. Otherwise recommend
   yes.
4. **Yes.** Add the marker label to each issue the skill says, and end its body with this line, after any
   "Original request" block:

   ```text
   Plan approval: <person's GitHub login> <YYYY-MM-DD> in session <link to this session, or its ID>
   ```

   The login is the person's in this session; when you cannot tell it, take it from `gh api user --jq .login` only
   when `gh` acts as that person, and otherwise ask. When the marker label does not exist in the repository, add
   neither the label nor the line, and say so.
5. **No.** Add neither the label nor the line, remove them from a marked issue whose body the run replaces, and
   publish the approved issues. An answer that reopens the plan sends
   you back to the draft; any other answer that is not a clear yes is no.

Remove the marker label and the line only on a no for a marked issue whose body the run replaces, or when the person
asks one of these skills to withdraw the pre-approval.

## Native relationship commands

`<owner>/<repo>` comes from the URL of the issue or milestone the person names, or the current repository's `origin`.
`<id>` is an issue's numeric `id` from the API, not its issue number.

| Action | Command |
| --- | --- |
| Read sub-issues | `gh api --paginate repos/<owner>/<repo>/issues/<n>/sub_issues` |
| Read blocked-by links | `gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocked_by` |
| Read the issues it blocks | `gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocking` |
| Attach a sub-issue | `gh api -X POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<id>` |
| Move a sub-issue to another parent | the same, with `-F replace_parent=true` |
| Detach a sub-issue | `gh api -X DELETE repos/<owner>/<repo>/issues/<parent>/sub_issue -F sub_issue_id=<id>` |
| Add a blocked-by link | `gh api -X POST repos/<owner>/<repo>/issues/<n>/dependencies/blocked_by -F issue_id=<blocker id>` |
| Remove a blocked-by link | `gh api -X DELETE repos/<owner>/<repo>/issues/<n>/dependencies/blocked_by/<blocker id>` |
| Create an issue | `gh api repos/<owner>/<repo>/issues -f title=<title> -F body=@<file>`, plus `-f 'labels[]=<label>'` per label and `-F milestone=<number>` when the skill sets one |
| Add a label | `gh api repos/<owner>/<repo>/issues/<n>/labels -f 'labels[]=<label>'` |
| Edit an issue | `gh api -X PATCH repos/<owner>/<repo>/issues/<n> -f title=<title> -F body=@<file>`, plus labels as above |
| Close as not planned | `gh api -X PATCH repos/<owner>/<repo>/issues/<n> -f state=closed -f state_reason=not_planned` |
| Comment | `gh api repos/<owner>/<repo>/issues/<n>/comments -F body=@<file>` |

Create issues in dependency order, blockers first, so every link can reference a real issue.

## Grilling a draft epic

When a grilling session seeds from a draft epic, also read the description of the draft's milestone and the epics in that
milestone whose titles no longer start with `draft:`, leaving out any closed as not planned, and treat both as fixed. Before grilling ends, settle with the
person the fate of each of the draft's existing sub-issues: **keep**, **move** to another epic, **close** as not
planned, or **split**. `to-tickets` applies those decisions.
