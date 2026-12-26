# Running the coverage and translation reviewers

Read when starting `formal-specs:coverage-reviewer` or `formal-specs:translation-reviewer`. Shared by the `assess-spec`
and `write-spec` skills.

- **Only the request.** Start each from its agent definition with only its request fields, which
  [reviewer-request](../reviewer-request/SKILL.md#request) defines. Add no reasoning, no history and nothing you expect.
- **At the same time.** The two need nothing from each other, and neither sees the other's reply.
- **No stand-in.** When an agent cannot be started, or its reply lacks the core marker twice, that review was not done:
  say so to the person. Never do a review yourself in its place.

## The coverage reviewer's two stops

The coverage reviewer stops twice and asks for a blind reader, `formal-specs:promise-reader` first and
`formal-specs:claim-reader` second. Its stops, the readers and its report are one round. At each stop:

1. Read the file its reply names under `prompt`. Start the agent it names under `start` with that file's whole content
   as the prompt, word for word, and nothing else: no path, no greeting, no word about the review. When it names
   several files, start a new reader for each.
2. Resume the same coverage reviewer once with every reader's reply, word for word, each beside its file's path when
   there are several. For a long reply, write it unchanged to a file outside the repository and pass the path. Never
   shorten, correct or comment on it.

The first stop may carry requirement problems. Pass them to the person at once, or, when several coverage reviewers
run together, as soon as each has made its first stop. Go on with both readers all the same: the review is already under
way.

When a reader cannot be started, tell the coverage reviewer so. Its review is then not done.
