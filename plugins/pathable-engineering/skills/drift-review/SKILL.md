---
name: drift-review
description: Review one area of a repository for slow architectural and maintainability drift from its owning documents, verify and cap the findings, and file or update GitHub issues labelled drift. Read-only on the repository. Use for a scheduled drift review or when a person asks for a drift review of an area.
---

# Drift review

Per-pull-request checks see one diff at a time. They judge whether a change is acceptable, not whether an area still
matches what its owning documents promise after many acceptable changes. A drift review looks for that slow decay. It
reviews one area as it stands, files what it can verify as GitHub issues labelled `drift`, and leaves triage and fixes
to a person.

Read the repository's drift file at `.agents/drift-review.md` first. [drift-file.md](drift-file.md) says what each of
its sections means. It owns the area list, the repository's extra categories and checks, which tool output is context
only, and the label policy. This skill owns the procedure, the core categories, the finding fields and the issue
format. If the repository has no drift file, stop and tell the person: this skill does not guess a repository's areas.

Also read the repository's `AGENTS.md` and anything the drift file's `## Extra rules` names.

## Arguments

- `scheduled`: a scheduled run. File and update issues without asking, then end with the report.
- Otherwise the run is interactive: show the findings and the exact issue changes, and write nothing to GitHub until
  the person approves.
- `area=<id>`: review that area instead of choosing by churn.
- `dry-run`: choose, review and report, but write nothing to GitHub.

## Boundaries

- Never edit, create or delete a repository file, branch, commit or pull request. Never push.
- Do not install dependencies, build, start services or reach any host other than GitHub. Verify by reading, tracing,
  searching and Git history.
- Write to GitHub only issues and issue comments labelled `drift`, through `gh api` REST calls or the GitHub MCP tools.
  `gh issue` and `gh pr` use GraphQL, which cloud sessions do not reach; the REST routes are in the `orchestrate`
  skill's [cloud-sessions.md](../orchestrate/cloud-sessions.md).
- Never print or file credentials, tokens, cookies, session references or record data. Never name a client or partner
  in any issue, comment or report.
- Do not file findings from the tools the drift file's `## Context-only tools` lists. Their output is context only.

## Categories

The core categories apply in every repository. The drift file's `## Categories` adds the repository's own, with the
checks for them.

| Category | Drift it looks for |
| --- | --- |
| `contract-drift` | Code that no longer does what its owning document says, or a document that describes behaviour, names or structure the code no longer has |
| `module-ownership` | A module reaching into another module's internals, or a re-export with no current consumer outside its parent. Only where the drift file names a module-boundary rule |
| `duplication` | Two helpers, constants, types or concepts that mean the same thing, within a package or across packages that share them |
| `complexity` | A module whose responsibilities have grown or blurred, or flexibility nothing uses: options, parameters or abstractions with one caller |
| `test-meaningfulness` | A promise in the owning document that no test would notice breaking, or a test that would still pass if the behaviour it names broke |
| `readability` | Names or structure that now mislead a maintainer because the code around them changed |
| `stale-seam` | A test seam whose removal condition is met, as [test-seams.md](../plan-verification/test-seams.md) defines it. Only where the planning file has a `## Test seams` section |
| `correctness` | A defect found while reviewing for the above; the review does not hunt for bugs |

## Findings

Findings use the same fields as the code reviewer's findings, so a person triages both the same way:

- `severity`: `blocking` when the code reviewer would block a change that introduced it today (a broken documented
  promise, an ownership violation, a test that cannot fail); otherwise `advisory`
- `category` from the tables above
- `file` and `line` at the reviewed commit
- `summary`: the drift in one sentence
- `failureScenario`: concrete inputs or state and the wrong outcome they produce, or for maintainability drift the
  concrete change a maintainer would get wrong
- `confidence`: `high` or `medium`; the review drops anything less
- `verification`: what the review read, traced, searched or ran to confirm the finding

One run reports at most five findings, highest severity and confidence first. A run with no finding is a valid result.

## Procedure

### 1. Set up

1. From the repository root, derive the repository slug from the `origin` URL's last two path segments, without
   `.git`, and set `R=<owner>/<repo>`. Find the default branch with `gh api repos/$R --jq .default_branch`.
2. If `git rev-parse --is-shallow-repository` prints `true`, run `git fetch --unshallow origin`. Run
   `git fetch origin <default>` and set `SHA=$(git rev-parse origin/<default>)`. This is the reviewed commit.
3. If `HEAD` is not `SHA`, read files with `git show $SHA:<path>`, or add a detached worktree at `SHA` under a
   temporary directory outside the repository and remove it when done. Never switch the current checkout.
4. Check the label with `gh api repos/$R/labels/drift`. If it is missing, follow the drift file's `## Label`:
   - `ask` (the default): in an interactive run, ask the person before creating it
     (`gh api repos/$R/labels -f name=drift -f color=5319e7 -f description="Slow architectural or maintainability drift found by the drift review"`);
     in a scheduled run, create nothing and end with a report that the label is missing.
   - `never-create`: create nothing. End with a report that the label is missing, and in an interactive run show the
     findings without filing them.
5. Find the tracking issue: the issue titled `Drift review log` among
   `gh api "repos/$R/issues?labels=drift&state=all&per_page=100"` (page with `&page=N`; skip entries with a
   `pull_request` field). If none exists, create it in a scheduled run when the label exists, or with approval in an
   interactive run, with label `drift` and a body that links to the drift file and says each comment records one run.

### 2. Choose the area

1. Read the tracking issue's comments (`gh api repos/$R/issues/<n>/comments`) and take, for each area, the latest
   comment whose first line is `<!-- drift-review area=<area> sha=<sha> -->`. If that commit no longer exists
   (`git cat-file -e <sha>^{commit}` fails), use the comment's `created_at` as the area's last review date instead.
2. Read each area's paths from the drift file's `## Areas` section: the backticked list items under `Paths`. Churn is
   the number of commits since the area's last reviewed commit that touch its paths; an area never reviewed counts
   commits from the last 90 days:

   ```bash
   doc=.agents/drift-review.md
   paths_of() { awk -v a="### \`$1\`" '$0==a{f=1;next} /^##/{f=0;p=0} f && /^- Paths:/{p=1;next} f && /^- /{p=0} p && /^  - `/{gsub(/^  - `|`$/,"");print}' "$doc"; }
   mapfile -t p < <(paths_of "$area")
   git rev-list --count "$last..$SHA" -- "${p[@]}"          # reviewed before, by commit
   git rev-list --count --since="$date" "$SHA" -- "${p[@]}" # reviewed before, commit gone
   git rev-list --count --since=90.days "$SHA" -- "${p[@]}" # never reviewed
   ```

3. In a scheduled run, skip every area the drift file marks `Scheduled: no`. Choose the area with the most churn, then
   the oldest review, then the drift file's order, unless `area=<id>` was given. If every area has zero churn, go to
   step 6 and record that no area changed.
4. List the commits since the last review that touch the area (`git log --format='%h %s' <range> -- "${p[@]}"`). They
   show where drift is likely, but review the area as it stands at `SHA`, not only the diff.
5. Measure the area at `SHA`: the number of text files under its paths and their total lines.

   ```bash
   git grep -I -c '' "$SHA" -- "${p[@]}" | awk -F: '{n++; l+=$NF} END {print n+0" files, "l+0" lines"}'
   ```

   The area is **large** when it has more files or more lines than the threshold: the drift file's `## Threshold`, or
   by default 150 files or 15,000 lines. A large area is reviewed in parts ([Review](#3-review)).

### 3. Review

Read the area's owning documents in full and the `AGENTS.md` or README of each package or workspace it touches. Then,
for an area within the threshold, read every source file, story and test under its paths and look for each category.

For a large area, review in parts, so the reading of one part never crowds out the next:

1. Take the parts the drift file names for the area (its `- Parts:` list). If it names none, split the area's paths
   yourself into parts. Measure each part as above, and split any part over the threshold, named or not, until each
   is within it: whole pathspecs where they fit, otherwise the directories under a large one, keeping a directory's
   source with its tests and stories. A directory with no subdirectories left to split is split into groups of its
   files, in path order. A single file over the threshold is a part of its own, reviewed as it is.
2. Hand each part to its own read-only subagent, one part per subagent, since notes you drop do not free context
   you have already read. Read a part yourself only when you cannot start a subagent, and then write down its
   candidate findings before you start the next. The subagent's request holds
   only the reviewed commit, the part's paths, the paths of the owning documents and of the `AGENTS.md` or README of
   each package the part touches, the categories with their checks below and the drift file's, the "Do not report"
   rules below, and the finding fields; never what you expect it to find or where. It replies with candidate
   findings in the finding fields and the names of the helpers, constants, types and schemas the part defines, and
   nothing else.
3. Keep across parts only: the owning documents' promises, the candidate findings so far, and the names of the
   helpers, constants, types and schemas each part defines, so `duplication` can be checked across parts.
4. After the last part, search the whole area for the names in that list, to find duplication that crosses parts.

Every candidate, from you or a subagent, goes through [Verify and cap](#4-verify-and-cap). Use the drift file's checks for its own categories, and
these for the core ones:

- **contract-drift**: take each concrete promise in the owning document (an outcome, status, name, export, ordering,
  ownership statement or keyboard behaviour) and find the code that keeps it. Check that the names, paths and
  operations the document mentions still exist, and that statements about what is deferred or not yet built are still
  true. Two documents that disagree about the same code are drift. Code comments that restate a document's promise
  count too.
- **duplication** of a pattern: when several siblings follow one pattern, check that each still follows it, and report
  the ones that fell behind.
- **duplication** of a meaning: for each helper, constant, type and schema in the area, search the owning package and
  the packages it shares behaviour with for another that means the same thing.
- **module-ownership**: for each parent module with a child directory, search for imports of a child path from
  anywhere other than its parent, tests included. Check that each re-export from a parent has a current consumer.
- **complexity**: modules that now hold several unrelated responsibilities, and options, parameters, generic types or
  abstractions with a single caller or a single value in use.
- **test-meaningfulness**: for each documented promise, find the test or story that would fail if it broke. Report a
  promise with no such test, or a test whose assertions would survive the behaviour breaking.
- **stale-seam**: read the `## Test seams` section of the planning file (`.agents/planning.md`) and the open-seam
  list it names. Without that section, skip this category and say so in the report. For each listed seam in the area,
  check whether its removal condition is met: the production path or contract signal it names exists and shows the
  same fact the seam supplies. Report each seam whose condition is met.

Do not report: style preferences; anything the owning document already lists as a known gap, accepted limitation or
linked open issue; findings from context-only tools; or a change that would merely be nicer. A single unused parameter,
a redundant local or a naming nit is not drift unless it misleads a maintainer about behaviour. One finding can cover
several locations of the same drift: report it once and list the other locations.

### 4. Verify and cap

For each candidate, before keeping it:

1. Re-read the cited code at `SHA` and the document passage it depends on, and trace the path end to end.
2. Try to refute it: look for an approved exception in the owning document, `AGENTS.md` or anything the drift file's
   `## Extra rules` names, a caller, story or test you missed, or an open issue that already covers it.
3. Write the `failureScenario` with concrete inputs or state and the wrong outcome, or the concrete change a maintainer
   would get wrong. If you cannot, drop the candidate.
4. Record in `verification` what you read, traced, searched or ran.

Keep only `high` and `medium` confidence findings. Sort by severity, then confidence, and keep at most five.

### 5. Deduplicate

List the open `drift` issues and those closed as not planned
(`gh api "repos/$R/issues?labels=drift&state=closed&per_page=100"`, keeping `state_reason` of `not_planned`). The
`drift-finding` marker's area, category and file narrow the candidates; read each candidate's summary to decide.
Several issues can share a marker, and the same drift is a match even when its line moved.

- Matches an open issue: plan a comment instead of a new issue.
- Matches an issue closed as not planned: drop it, unless the code changed so the closing decision no longer applies;
  then file a new issue that links the closed one and says what changed.
- No match: plan a new issue.

### 6. File and record

In an interactive run, show the person the planned issues, comments and tracking comment in full, and wait for
approval. Apply their edits. In a `dry-run`, show them and stop.

New issue (`gh api repos/$R/issues -f title=... -f body=... -f 'labels[]=drift'`), titled `drift(<area>): <summary>`:

```markdown
**Area:** `<area>` ([drift review](https://github.com/<R>/blob/<default>/.agents/drift-review.md))
**Reviewed commit:** <SHA>
**Severity:** <severity> · **Category:** <category> · **Confidence:** <confidence>
**Location:** [`<file>:<line>`](https://github.com/<R>/blob/<SHA>/<file>#L<line>)
**Owning document:** <absolute link to the document section at `<SHA>`>

<summary>

**Failure scenario.** <failureScenario>

**Verification.** <verification>

<!-- drift-finding area=<area> category=<category> file=<file> -->
```

Update to an open issue (`gh api repos/$R/issues/<n>/comments -f body=...`): `Still present at <SHA>`, the current
location, and only evidence the issue does not already have.

Issue text is not rendered in the repository, so every link in it is an absolute GitHub URL.

Then comment on the tracking issue, every run, including runs with no findings:

```markdown
<!-- drift-review area=<area> sha=<SHA> -->

**<area>** reviewed at <SHA> · <n> commits since <last sha or date, or "first review">
Filed: #a, #b · Updated: #c · Dropped after verification: <count>
```

When no finding survives, say `No verified findings.` in place of the issue lists. When no area changed, use
`area=none` in the marker and say every area is unchanged since its last review.

### 7. Report

End with: the area and why it was chosen (the churn table), the reviewed commit, its size and, for a large area,
the parts reviewed, links to issues filed and updated, the
tracking comment's link, and how many candidates were dropped and why, in one line each. Remove any temporary worktree.
