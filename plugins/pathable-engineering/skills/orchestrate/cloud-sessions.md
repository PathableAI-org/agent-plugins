# Cloud sessions

The `orchestrate` and `drift-review` skills share this file. Read it when a `gh pr` or `gh issue` command fails in a Claude Code cloud session.

Claude Code cloud sessions reach GitHub's REST API but not GraphQL. The session's proxy answers every GraphQL request
with HTTP 403, "GitHub GraphQL is not available from Claude Code sessions", and no environment setting allows it.
`gh pr` and `gh issue` subcommands use GraphQL, so they fail the same way.

**Detect it.** A command fails with that 403, or with another error that names GraphQL. Do not retry it and do not ask
for a network change. Take the REST route below for that step and for every later step of the session that needs it.

`gh api` fills `{owner}/{repo}` from the current clone. Write owner, repo, numbers and IDs literally wherever a row
says so. Pass a pull request body, comment or other prose as a file (`-F body=@<file>`), as
[Small commands](SKILL.md#rules-every-loop-keeps) says.

| Step with GraphQL | REST route |
| --- | --- |
| `gh pr view` | `gh api repos/{owner}/{repo}/pulls/N`: `draft`, `base.ref`, `head.sha`, `mergeable_state` and `merged`. Reviews at `.../pulls/N/reviews`, review comments at `.../pulls/N/comments`, conversation comments at `.../issues/N/comments`, check runs at `.../commits/<head SHA>/check-runs`. |
| Review threads | `gh api repos/{owner}/{repo}/pulls/N/ccr/review_threads`: each thread's `resolved`, `outdated`, `path`, `line` and `comment_ids`. |
| `gh pr create` | Push the branch, then `gh api repos/{owner}/{repo}/pulls -f title=<title> -f head=<branch> -f base=<base> -F body=@<file>`. It opens ready for review. |
| `gh pr edit` | `gh api -X PATCH repos/{owner}/{repo}/pulls/N` with `-f title=<title>`, `-F body=@<file>` or `-f base=<base>`. |
| `gh pr ready` | `gh api -X POST repos/{owner}/{repo}/pulls/N/ccr/ready_for_review`. |
| `gh pr ready --undo` | `gh api -X POST repos/{owner}/{repo}/pulls/N/ccr/convert_to_draft`. |
| Resolving a review thread | `gh api -X POST repos/<owner>/<repo>/pulls/N/ccr/comments/<comment_id>/resolve`, or `/unresolve`, with an ID from the thread's `comment_ids`. Write owner, repo, number and ID literally, one call per thread. |
| `gh pr merge` | None needed: the commands in [Routes](merging.md#routes) and [merge-queue.md](merge-queue.md) are already REST. |
| Stacks | List with `gh api repos/{owner}/{repo}/stacks`, or find a pull request's stack with `gh api "repos/{owner}/{repo}/stacks?pull_request=N"`. Create one with `gh api -X POST repos/{owner}/{repo}/stacks --input <file>`, the file holding `{"pull_requests":[<bottom>, ..., <top>]}`; add pull requests to an open stack with `POST .../stacks/<n>/add`, listing only the new ones. After a create or add, read the stack back with the `?pull_request=N` route before relying on it. |
| `gh issue view` | `gh api repos/{owner}/{repo}/issues/N`. Comments at `.../issues/N/comments`, sub-issues at `.../issues/N/sub_issues`, blockers at `.../issues/N/dependencies/blocked_by`. |
| `gh issue close` | `gh api -X PATCH repos/{owner}/{repo}/issues/N -f state=closed`, which closes it as completed. Add `-f state_reason=not_planned` to close it as not planned. |
| `gh issue create`, `edit`, `comment` | The REST commands in the `to-epic` skill's [Native relationship commands](../to-epic/issue-rules.md#native-relationship-commands). |
