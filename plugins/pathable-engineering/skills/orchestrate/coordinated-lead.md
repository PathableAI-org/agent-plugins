# Leading under a coordinating session

Read this when an epic or milestone session, your **coordinating session**, started you to lead one issue.

Lead the issue with this skill as usual, and:

1. **Ready.** Take the pull request to [ready](merging.md#ready), apart from approval.
2. **Approval.** Ask for it with [the approval request](merging.md#the-approval-request): from the person, routed as
   your prompt says, when [Approval](merging.md#approval) leaves it to a person; otherwise from the coordinating session
   your prompt names. End your turn while you wait.
3. **Merge.** Merge or enqueue the pull request, and follow it until it merges or is dropped, as
   [merging.md](merging.md#routes) and, under `merge-route: queue`, [merge-queue.md](merge-queue.md) say. Merge the
   default branch in only as [Keeping up to date](merging.md#keeping-up-to-date) says.
4. **Reports.** Report to the session that started you:
   - "merged", with the pull request URL, a one-line summary and each trivial conflict you resolved with its
     resolution, or none;
   - "dropped from the queue and not recoverable", with the reason;
   - a requirement problem, as [Coordinated runs](requirement-problem.md#coordinated-runs) says.
5. **Questions.** In each question you put to the person yourself, name the issues that your own issue blocks
   (`gh api --paginate repos/<owner>/<repo>/issues/<n>/dependencies/blocking`), or say that the answer blocks nothing
   else.
6. **Parked.** When the coordinating session parks you, end your turn and leave your branch as it is. Do not act on an
   answer from the person that you see first, such as an approving review on GitHub. Report it to the session that
   parked you, and wait until that session resumes you.
7. **Standing decisions.** When your issue is an epic's child, follow [standing-decisions.md](standing-decisions.md).
