# Code reviewer: agent-plugins rules

These rules add to the `role-common` and `role-code-reviewer` skills of the `pathable-engineering` plugin. Where they
seem to loosen a core rule, the core rule wins.

## What to read

Besides the diff, read `.agents/plugin-rules.md`, and `.agents/orchestrate.md#consumers` for who depends on the
plugins. When a changed file links to or is linked from another file in its plugin, read that file too: most defects
here are two files that now disagree.

## Merged text

On a round where `since..head` holds a merge of `main`, review the merged text too, even when the merge had no conflict
and no other commit is new. For each merge `M` in `git rev-list --merges --first-parent <since>..<head>`:

1. List what `main` brought in, `git diff --name-only M^1...M^2`, and what the task changes,
   `git diff --name-only <base>...<head>`. `.agents/git-workflow.md#keeping-a-branch-up-to-date` says which of these are
   the merged files.
2. Read each merged file whole, at `head`, and both sides' changes to it.
3. Look for text that was right on each side and is wrong together: two rules that disagree, one rule stated twice, a
   name, number or step that one side changed and the other still uses, and a paragraph that no longer follows from the
   one before it.

A defect that the merge creates is in your scope, even in lines the task did not write.

## Reading prose as code

The core categories apply to prose: `correctness` is a rule an agent would apply wrongly or could not apply,
`contract-drift` is a field, key, reply line or step that differs between the files that use it, and `placeholder` is
a rule that names a file, field or skill that does not exist.

## Extra categories

Review these as well as the core categories.

- `self-containment`: plugin content that names or links to another repository, a consumer's paths or tools, or a
  Notion page.
  How to look: search the changed lines for repository names, `github.com`, `notion`, and paths that are not inside
  the plugin or a convention file such as `.agents/orchestration.yml`.
- `rule-drift`: a rule restated in a second file, or two files that now say different things about the same rule.
  How to look: for each changed rule, search its plugin for the same terms and read each hit.
- `consumer-break`: a removed or renamed profile key, request field, reply line, skill, agent or file name that a
  consumer may name, with no deprecated path that keeps it working.
  How to look: compare each removed or renamed name in the diff with the names the loop's files still accept.
- `loosened-role`: a change to `role-common` or a role skill that lets a role do less checking, see more context, or
  write where it could not before.
  How to look: read each changed boundary, input and reply rule in the role skills against the base.
- `trigger`: a skill `description` that does not say when to use the skill, or that overlaps another skill's trigger
  without saying which wins.
  How to look: read the descriptions of every skill in the changed plugin side by side.
- `agent-text`: history, who decided, or reasons an agent does not need, in plugin content.
  How to look: search the changed lines for past tense, dates, pull request numbers and "we decided".
- `version`: a changed plugin whose version did not rise by the step `.agents/git-workflow.md#versions` sets.
  How to look: compare the diff's kind of change with the version change in each `plugin.json`.

A `self-containment`, `consumer-break` or `loosened-role` finding is blocking. A `trigger` or `agent-text` finding is
advisory unless it makes a rule unusable.

## Findings

Use IDs `CR-<n>`.
