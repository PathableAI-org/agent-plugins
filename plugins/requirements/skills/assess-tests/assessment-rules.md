# Rules of an assessment

Read before the first step of an assessment, and again after context compaction. Shared by the
`formal-specs:assess-spec` and `assess-tests` skills. An **item** is an entry of the list your skill makes: a contract,
a claim or a test. Your skill gives the steps, the tables, the parts, the requests and the report.

## Before you start

- **The report is the whole result.** Change no file in the repository, file no issue and post nothing. The report is
  not stored.
- **Where to run.** Run in the session the person talks to. A subagent may not be able to start the agents it needs.

## The list

- **In doubt.** When unsure of an item, include it and say why, since one left out is never judged.
- **Show it.** Show the person the list, with the reason for each item, and go on.
- **An area stops there.** Do not go on: ask whether to assess all of it, some of it or nothing. Start none of the
  agents your skill runs before they answer.
- **An empty list:** say so with where you looked, and stop.

## The commits

- **A diff:** `head` is its last commit, and `base` the commit it is compared with: a commit's first parent, or where a
  branch left the default branch.
- **Anything else:** `base` and `head` are both the commit checked out.
- **Uncommitted changes** to the files your skill names: ask whether they count. When they do, `head` is `none`, `base`
  is the commit they are compared with and `files` lists them.

## Running the agents

- **Start every part's agents before you act on any reply.**
- **Problems go to the person before the report.** Collect the problems your skill names until every reviewer it waits
  for has made its first reply, so that all parts' problems arrive together. Then pass each on as the agent wrote it,
  with no wording and no reading of your own. Do the same with a problem that a later reply brings.
- **The assessment goes on.** It is already under way: go on with it, the blind readers and the report included, without
  waiting for an answer, and list what waits on a problem as waiting. After a requirement problem, start no other work
  until the person says to continue.

## The report

- Write one report for all parts, in the person's words rather than the agents' IDs. Merge a finding that two parts
  made.
- Sort by kind, not by the agents' severity.
- For a diff, say of each finding your skill names whether the change caused it or it was already there.
- When every list your skill names is empty, open with "No findings", then give the commit and the items all the same.
- The report is out of date for whatever a later change touches among the things your skill names. Say so when the
  person asks about an earlier one.
- Offer the next step in one line, and take it only when the person asks.
