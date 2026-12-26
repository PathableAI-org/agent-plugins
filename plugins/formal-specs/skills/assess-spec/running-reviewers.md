# Running the spec and test reviewers

Read when starting `formal-specs:coverage-reviewer`, `formal-specs:translation-reviewer`, `formal-specs:test-reviewer` or
`formal-specs:claim-breaker` outside the orchestrate loop. Shared by the `assess-spec`, `assess-tests` and `write-spec`
skills.

- **Only the request.** Start each from its agent definition with only its request fields, which
  [reviewer-request](../reviewer-request/SKILL.md#request) defines. Add no reasoning, no history and nothing you expect.
- **At the same time.** The two you start together, coverage with translation or test reviewer with claim breaker, need
  nothing from each other to start, and neither sees the other's reply. The one exception is a successful cheat, which
  goes to the test reviewer as `cheats`.
- **No stand-in.** When an agent cannot be started, or its reply lacks the core marker twice, that review was not done:
  say so to the person. Never do a review yourself in its place.

## Stops for a blind reader

The coverage reviewer stops twice and asks for a blind reader, `formal-specs:promise-reader` first and
`formal-specs:claim-reader` second. The test reviewer stops once, for `formal-specs:test-reader`. A reviewer's stops, the
readers and its report are one round. At each stop:

1. Read the file its reply names under `prompt`. Start the agent it names under `start` with that file's whole content
   as the prompt, word for word, and nothing else: no path, no greeting, no word about the review. When it names
   several files, start a new reader for each.
2. Resume the same reviewer once with every reader's reply, word for word, each beside its file's path when
   there are several. For a long reply, write it unchanged to a file outside the repository and pass the path. Never
   shorten, correct or comment on it.

The first stop may carry requirement problems, and the test reviewer's also claim problems. Pass them to the person at
once, or, when several of the same reviewer run together, as soon as each has made its first stop. Go on with the readers
all the same: the review is already under way.

When a reader cannot be started, tell the reviewer so. Its review is then not done.
