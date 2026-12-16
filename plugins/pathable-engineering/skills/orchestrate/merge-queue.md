# Merge queue

Read this when the profile sets `merge-route: queue`.

The default branch requires GitHub's merge queue, and it is the only queue. The lead of each pull request enqueues
it itself as soon as it is ready. No session keeps a queue of its own, orders merges or tells a lead when to merge.

1. Re-read the pull request's head on GitHub and confirm it equals the SHA the approval covers. The enqueue request
   takes no head SHA, so this check is what ties the queue entry to the approved head.
2. Enqueue with the exact command `docs.git-workflow` gives, as the whole command. When it gives none, the command
   is `gh api -X PUT repos/<owner>/<repo>/pulls/<number>/merge-async -f merge_action=merge_queue`. Send no
   `merge_method`, `commit_title` or `commit_message`: GitHub rejects them in a queue request.
3. The request returns 202 with a request `uuid`, 200 when the pull request is already queued or merged, and 409
   while an earlier request is pending. In the same turn, read
   `gh api repos/<owner>/<repo>/pulls/<number>/merge-async/<uuid>` until its state is `enqueued`, `merged` or
   `failed`, at most five times over about a minute. `pending` is not final. When it is still `pending` after that,
   keep the `uuid`, go to step 4, and read the request again at the check-in before the timeline. Report a `failed`
   request with its reason.
4. `enqueued` is not merged. End the turn with one check-in about 30 minutes out (`send_later` in cloud sessions).
5. At each check-in, read the latest merge-queue event on the pull request's timeline, then whether it merged
   (`gh api repos/<owner>/<repo>/pulls/<number> --jq .merged`). Read every timeline page, `page=1`, `2` and on, until a
   page holds fewer than 100 events, and take the last queue event across all of them:

   ```sh
   gh api 'repos/<owner>/<repo>/issues/<number>/timeline?per_page=100&page=<n>' \
     --jq '"events: \(length)", (.[] | select(.event == "added_to_merge_queue" or .event == "removed_from_merge_queue") | "\(.event) \(.actor.login)")'
   ```

   Then:
   - `merged` is true: it merged. Report "merged".
   - The latest queue event is `removed_from_merge_queue` and `merged` is false: it left the queue without merging.
     A successful merge also records that event, so read `merged` once more before acting. When the event's actor is
     `github-merge-queue[bot]`, the queue **dropped** it: handle it as [Keeping up to date](merging.md#keeping-up-to-date)
     says. When the actor is a person, that person took it out: treat it as a request to wait, do not enqueue it
     again, and report "dropped from the queue and not recoverable", with the reason "taken out of the queue by
     <login>".
   - The latest queue event is `added_to_merge_queue`: it is still queued. Schedule the next check-in, about 30
     minutes out.
   - No queue event on any page: report "dropped from the queue and not recoverable", with the reason "no
     merge-queue event found", instead of scheduling another check-in.

This chain of check-ins is the one exception to the single two-hour check-in of
[No polling](SKILL.md#rules-every-loop-keeps): at most one check-in is scheduled at a time, and the chain ends when
the pull request merges or is reported dropped.

When GitHub reports that the default branch does not require a merge queue, use the direct route in
[Routes](merging.md#routes) instead, under the same rules for when a pull request is ready.
